import * as z from "zod/v4";
import { makeParameters } from "../../../src/api.v4";

export const paramPages = makeParameters([
  {
    name: "page",
    type: "Query",
    description: "Page number",
    schema: z.number().optional(),
  },
  {
    name: "per_page",
    type: "Query",
    schema: z.number().optional(),
  },
]);
