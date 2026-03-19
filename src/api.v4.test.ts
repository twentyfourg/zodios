import express from "express";
import { AddressInfo } from "net";
import * as z from "zod/v4";
import {
  makeApi,
  makeCrudApi,
  mergeApis,
  Zodios,
  parametersBuilder,
  apiBuilder,
} from "./index.v4";
import { Assert } from "./utils.types.v4";

const userSchema = z.object({
  id: z.number(),
  name: z.string(),
});

const usersSchema = z.array(userSchema);

describe("makeApi (v4)", () => {
  it("should build with parameters (Path,Query,Body,Header)", () => {
    const optionalTrueSchema = z.boolean().default(true).optional();
    const partialUserSchema = userSchema.partial();
    const bearerSchema = z.string().transform((s) => `Bearer ${s}`);
    const api = makeApi([
      {
        method: "post",
        path: "/users/:id",
        alias: "createUser",
        description: "Create a user",
        parameters: [
          {
            name: "id",
            type: "Path",
            description: "The user id",
            schema: z.number(),
          },
          {
            name: "homonyms",
            type: "Query",
            description: "Allow homonyms",
            schema: optionalTrueSchema,
          },
          {
            name: "body",
            type: "Body",
            description: "The object to create",
            schema: partialUserSchema,
          },
          {
            name: "Authorization",
            type: "Header",
            description: "The user token",
            schema: bearerSchema,
          },
        ],
        response: userSchema,
      },
    ]);

    const test: Assert<
      (typeof api)[0]["response"],
      typeof userSchema
    > = true;
  });
});

describe("parametersBuilder (v4)", () => {
  it("should build parameters (Path,Query,Body,Header)", () => {
    const optionalTrueSchema = z.boolean().default(true).optional();
    const partialUserSchema = userSchema.partial();

    const parameters = parametersBuilder()
      .addParameters("Path", {
        id: z.number(),
      })
      .addQueries({
        homonyms: optionalTrueSchema,
      })
      .addBody(partialUserSchema)
      .build();

    const test: Assert<
      (typeof parameters)[number],
      | {
          name: "id";
          type: "Path";
          description?: string;
          schema: z.ZodNumber;
        }
      | {
          name: "homonyms";
          type: "Query";
          description?: string;
          schema: typeof optionalTrueSchema;
        }
      | {
          name: "body";
          type: "Body";
          description?: string;
          schema: typeof partialUserSchema;
        }
    > = true;
  });
});

describe("makeCrudApi (v4)", () => {
  let app: express.Express;
  let server: ReturnType<typeof app.listen>;
  let port: number;

  beforeAll(async () => {
    app = express();
    app.use(express.json());
    app.get("/users", (_req, res) => {
      res.status(200).json([{ id: 1, name: "test" }]);
    });
    app.get("/users/:id", (req, res) => {
      res.status(200).json({ id: Number(req.params.id), name: "test" });
    });
    app.post("/users", (_req, res) => {
      res.status(200).json({ id: 1, name: "test" });
    });
    app.put("/users/:id", (req, res) => {
      res.status(200).json({ id: Number(req.params.id), name: req.body.name });
    });
    app.patch("/users/:id", (req, res) => {
      res.status(200).json({ id: Number(req.params.id), name: req.body.name });
    });
    app.delete("/users/:id", (req, res) => {
      res.status(200).json({ id: Number(req.params.id), name: "test" });
    });
    server = app.listen(0);
    port = (server.address() as AddressInfo).port;
  });

  afterAll(() => {
    server.close();
  });

  it("should create a CRUD api definition and request with v4 entrypoint", async () => {
    const api = makeCrudApi("user", userSchema);
    const client = new Zodios(`http://localhost:${port}`, api);

    const users = await client.getUsers();
    const created = await client.createUser({ name: "test" });

    expect(users).toEqual([{ id: 1, name: "test" }]);
    expect(created).toEqual({ id: 1, name: "test" });
  });
});

describe("mergeApis / apiBuilder (v4)", () => {
  it("should merge two apis", () => {
    const api1 = makeApi([
      {
        method: "get",
        path: "/",
        alias: "getUsers",
        description: "Get all users",
        response: usersSchema,
      },
    ]);

    const api2 = makeApi([
      {
        method: "get",
        path: "/:id",
        alias: "getUser",
        description: "Get a user",
        response: userSchema,
      },
    ]);

    const merged = mergeApis({
      "/users": api1,
      "/admins": api2,
    });

    expect(merged[0].path).toEqual("/users");
    expect(merged[1].path).toEqual("/admins/:id");
  });

  it("should build an api with one endpoint", () => {
    const api = apiBuilder({
      method: "get",
      path: "/users",
      alias: "getUsers",
      description: "Get all users",
      response: usersSchema,
    }).build();

    const test: Assert<
      typeof api,
      [
        {
          method: "get";
          path: "/users";
          alias: "getUsers";
          description: "Get all users";
          response: typeof usersSchema;
        }
      ]
    > = true;

    expect(api).toEqual([
      {
        method: "get",
        path: "/users",
        alias: "getUsers",
        description: "Get all users",
        response: usersSchema,
      },
    ]);
  });
});
