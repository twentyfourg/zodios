import { AxiosError } from "axios";
import express from "express";
import { AddressInfo } from "net";
import { z } from "zod/v4";
globalThis.FormData = require("form-data");
import { Zodios } from "./zodios.v4";
import { ZodiosError } from "./zodios-error";
import { isErrorFromAlias, isErrorFromPath } from "./zodios-error.utils.v4";
import { Assert } from "./utils.types.v4";

describe("Zodios (v4)", () => {
  let app: express.Express;
  let server: ReturnType<typeof app.listen>;
  let port: number;

  beforeAll(async () => {
    app = express();
    app.use(express.json());
    app.get("/path/:uuid", (req, res) => {
      res.status(200).json({ uuid: req.params.uuid });
    });
    app.get("/error502", (_req, res) => {
      res.status(502).json({ error: { message: "bad gateway" } });
    });
    app.get("/:id", (req, res) => {
      res.status(200).json({ id: Number(req.params.id), name: "test" });
    });
    server = app.listen(0);
    port = (server.address() as AddressInfo).port;
  });

  afterAll(() => {
    server.close();
  });

  it("should make an http request through the v4 entrypoint", async () => {
    const zodios = new Zodios(`http://localhost:${port}`, [
      {
        method: "get",
        path: "/:id",
        alias: "getById",
        response: z.object({
          id: z.number(),
          name: z.string(),
        }),
      },
    ]);

    const response = await zodios.getById({ params: { id: 7 } });
    const testResponseType: Assert<typeof response, { id: number; name: string }> =
      true;

    expect(response).toEqual({ id: 7, name: "test" });
  });

  it("should reject UUIDs with invalid variant bits in v4", async () => {
    const zodios = new Zodios(`http://localhost:${port}`, [
      {
        method: "get",
        path: "/path/:uuid",
        parameters: [
          {
            name: "uuid",
            type: "Path",
            schema: z.uuid(),
          },
        ],
        response: z.object({
          uuid: z.string(),
        }),
      },
    ]);

    let error;
    try {
      await zodios.get("/path/:uuid", {
        params: { uuid: "123e4567-e89b-12d3-c456-426614174000" },
      });
    } catch (e) {
      error = e;
    }

    expect(error).toBeInstanceOf(ZodiosError);
    expect((error as ZodiosError).message).toBe(
      "Zodios: Invalid Path parameter 'uuid'"
    );
  });

  it("should preserve error helper typing through the v4 entrypoint", async () => {
    const zodios = new Zodios(`http://localhost:${port}`, [
      {
        method: "get",
        alias: "getError502",
        path: "/error502",
        response: z.void(),
        errors: [
          {
            status: 502,
            schema: z.object({
              error: z.object({
                message: z.string(),
                _502: z.literal(true),
              }),
            }),
          },
        ],
      },
    ]);

    let error;
    try {
      await zodios.get("/error502");
    } catch (e) {
      error = e;
    }

    expect(error).toBeInstanceOf(AxiosError);

    if (isErrorFromPath(zodios.api, "get", "/error502", error)) {
      const data = error.response.data;
      const test: Assert<typeof data, { error: { message: string; _502: true } }> =
        true;
      expect(error.response.status).toBe(502);
    }

    if (isErrorFromAlias(zodios.api, "getError502", error)) {
      const data = error.response.data;
      const test: Assert<typeof data, { error: { message: string; _502: true } }> =
        true;
      expect(error.response.status).toBe(502);
    }
  });
});
