 # Maintenace Disclaimer

This repo is not intended to replace the official zod package. This is an internal fork to patch security noitces and add support for zodv4.

If you're a maintainer from zod and somehow make it here, 24G claims no comercial ownership of added code. We would be happy to provide any and all of our changes free of charge and with no IP limitations if they seem useful.

## Changes from last published Zod version
- Add `/v4` export path for all public methods that support Zod v4.
- Dropped support for Axios `<1.0.0`.
- Security updates

# Original README

 <h1 align="center">Zodios</h1>
 <p align="center">
   <a href="https://github.com/ecyrbe/zodios">
     <img align="center" src="https://raw.githubusercontent.com/ecyrbe/zodios/main/docs/logo.svg" width="128px" alt="Zodios logo">
   </a>
 </p>
 <p align="center">
    Zodios is a typescript api client and an optional api server with auto-completion features backed by <a href="https://axios-http.com" >axios</a> and <a href="https://github.com/colinhacks/zod">zod</a> and <a href="https://expressjs.com/">express</a>
    <br/>
    <a href="https://www.zodios.org/">Documentation</a>
 </p>
 
 <p align="center">
  <a href="https://github.com/twentyfourg/zodios/packages">
  <img src="https://img.shields.io/badge/GitHub%20Packages-%40twentyfourg%2Fzodios--core-blue" alt="langue typescript">
   </a>
  <a href="https://github.com/twentyfourg/zodios/packages">
  <img alt="registry" src="https://img.shields.io/badge/registry-GitHub%20Packages-blue">
   </a>
   <a href="https://github.com/ecyrbe/zodios/blob/main/LICENSE">
    <img alt="GitHub" src="https://img.shields.io/github/license/ecyrbe/zodios">   
   </a>
   <img alt="GitHub Workflow Status" src="https://img.shields.io/github/actions/workflow/status/ecyrbe/zodios/ci.yml?branch=main">
 </p>
<p align="center">
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/core?label=%40zodios%2Fcore"/>
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/fetch?label=%40zodios%2Ffetch"/>
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/axios?label=%40zodios%2Faxios"/>
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/react?label=%40zodios%2Freact"/>
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/express?label=%40zodios%2Fexpress"/>
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/openapi?label=%40zodios%2Fopenapi"/>
   <img alt="Bundle Size" src="https://img.shields.io/bundlephobia/minzip/@zodios/testing?label=%40zodios%2Ftesting"/>
</p>

https://user-images.githubusercontent.com/633115/185851987-554f5686-cb78-4096-8ff5-c8d61b645608.mp4

# What is it ?

It's an axios compatible API client and an optional expressJS compatible API server with the following features:  
  
- really simple centralized API declaration
- typescript autocompletion in your favorite IDE for URL and parameters
- typescript response types
- parameters and responses schema thanks to zod
- response schema validation
- powerfull plugins like `fetch` adapter or `auth` automatic injection
- all axios features available
- `@tanstack/query` wrappers for react and solid (vue, svelte, etc, soon)
- all expressJS features available (middlewares, etc.)

  
**Table of contents:**

- [What is it ?](#what-is-it-)
- [Install](#install)
  - [Client and api definitions :](#client-and-api-definitions-)
  - [Server :](#server-)
- [Migrating to Zod V4](#migrating-to-zod-v4)
- [How to use it on client side ?](#how-to-use-it-on-client-side-)
  - [Declare your API with zodios](#declare-your-api-with-zodios)
  - [API definition format](#api-definition-format)
- [Full documentation](#full-documentation)
- [Ecosystem](#ecosystem)
- [Roadmap](#roadmap)
- [Dependencies](#dependencies)

# Install

## Client and api definitions :

```bash
> npm install @twentyfourg/zodios-core
```

or

```bash
> yarn add @twentyfourg/zodios-core
```

For Zod 4 incremental migration, switch your imports to `@twentyfourg/zodios-core/v4` and `zod/v4`.

```ts
import { Zodios } from "@twentyfourg/zodios-core/v4";
import { z } from "zod/v4";
```

## Server :
  
```bash
> npm install @twentyfourg/zodios-core @twentyfourg/zodios-express
```

or

```bash
> yarn add @twentyfourg/zodios-core @twentyfourg/zodios-express
```

# Migrating to Zod V4

Zodios supports a progressive migration path from Zod 3 to Zod 4 by using versioned entrypoints. The intent is to let teams migrate route block by route block instead of forcing a full rewrite in one pass.

- Keep existing Zod 3 code on `@twentyfourg/zodios-core` and `zod`
- Move migrated code to `@twentyfourg/zodios-core/v4` and `zod/v4`
- If you also use server helpers, mirror that split with `@twentyfourg/zodios-express` and `@twentyfourg/zodios-express/v4`
- If you generate OpenAPI, do the same with `@twentyfourg/zodios-openapi` and `@twentyfourg/zodios-openapi/v4`

## Recommended progressive migration flow

1. Upgrade to a Zod version that exposes both entrypoints, such as `zod@^3.25.0`.
2. Leave existing route blocks and API definitions on the v3 imports.
3. Pick one route block to migrate, for example `meter.api.ts`.
4. Change only that block's imports to `@twentyfourg/zodios-core/v4` and `zod/v4`.
5. If that route block uses server helpers, point its route module at a duplicated v4 context created with `@twentyfourg/zodios-express/v4`.
6. Split your aggregated API definitions into `v3Apis` and `v4Apis`.
7. Register migrated route blocks through a separate v4 router instead of mixing v3 and v4 API arrays together.
6. Repeat route block by route block until the project is fully on v4.

## Server pattern: duplicate context, split routing

On the server side, the important idea is to split at the router boundary. Keep one context for v3 routes and another for v4 routes:

```ts
import { zodiosContext } from "@twentyfourg/zodios-express";
import { zodiosContext as zodiosContextV4 } from "@twentyfourg/zodios-express/v4";
import { z } from "zod";
import { z as z4 } from "zod/v4";

import { v3Apis, v4Apis } from "./api";

const context = zodiosContext(
  z.object({
    user: z.object({
      accountId: z.string(),
      email: z.string(),
    }),
  })
);

const contextV4 = zodiosContextV4(
  z4.object({
    user: z4.object({
      accountId: z4.string(),
      email: z4.string(),
    }),
  })
);

const v3Router = context.router(v3Apis);
const v4Router = contextV4.router(v4Apis);

app.use(v3Router);
app.use(v4Router);
```

In practice, the pattern is:

- keep existing `.api.ts` files on v3
- migrate one `.api.ts` file to v4
- point that route module at the v4 context
- keep v3 and v4 routers mounted side by side

This keeps the migration local to the route block you are touching. A route group like `message`, `meter`, or `insights` can move independently as long as you do not combine v3 and v4 endpoint definitions before router creation.

For example, split your aggregated API definitions by version:

```ts
import message from "./message.api";
import question from "./question.api";
import meter from "./meter.api";

export const v3Apis = [
  ...message,
  ...question,
];

export const v4Apis = [
  ...meter,
];
```

## OpenAPI during migration

If you generate documentation, build your v3 and v4 OpenAPI documents separately during the migration window, then merge the plain JSON output if you still want one combined docs endpoint. In other words:

- `@twentyfourg/zodios-openapi` should build docs for `v3Apis`
- `@twentyfourg/zodios-openapi/v4` should build docs for `v4Apis`
- merge the resulting documents after generation, not before

A full migration is also completely valid. If the developer doing the work is comfortable updating all schemas, route registrations, and supporting packages in one pass, they can switch the whole project directly to the `/v4` entrypoints instead of running both versions side by side.

## Common pitfalls

- Do not merge v3 and v4 endpoint arrays into one `apis` array and pass that to a single router or OpenAPI builder. Split first, then register/build separately.
- If you duplicate contexts, keep each route module on the matching context. A v4 API block should be registered through the v4 context.
- Be careful with route-level middleware. If a migrated router adds auth middleware with `router.use(...)` and no path, that middleware may apply more broadly than intended once the router is mounted.
- If TypeScript reports non-portable inferred types when using linked local packages, add explicit annotations for exported aggregated API arrays or cast route module exports to plain Express `Router` at the module boundary.

# How to use it on client side ?

For an almost complete example on how to use zodios and how to split your APIs declarations, take a look at [dev.to](examples/dev.to/) example.

## Declare your API with zodios

Here is an example of API declaration with Zodios.
  
```typescript
import { Zodios } from "@twentyfourg/zodios-core";
import { z } from "zod";

const apiClient = new Zodios(
  "https://jsonplaceholder.typicode.com",
  // API definition
  [
    {
      method: "get",
      path: "/users/:id", // auto detect :id and ask for it in apiClient get params
      alias: "getUser", // optional alias to call this endpoint with it
      description: "Get a user",
      response: z.object({
        id: z.number(),
        name: z.string(),
      }),
    },
  ],
);
```

Calling this API is now easy and has builtin autocomplete features :  
  
```typescript
//   typed                     auto-complete path   auto-complete params
//     ▼                               ▼                   ▼
const user = await apiClient.get("/users/:id", { params: { id: 7 } });
console.log(user);
```
  
It should output  
  
```js
{ id: 7, name: 'Kurtis Weissnat' }
```
You can also use aliases :
  
```typescript
//   typed                     alias   auto-complete params
//     ▼                        ▼                ▼
const user = await apiClient.getUser({ params: { id: 7 } });
console.log(user);
```
## API definition format

```typescript
type ZodiosEndpointDescriptions = Array<{
  method: 'get'|'post'|'put'|'patch'|'delete';
  path: string; // example: /posts/:postId/comments/:commentId
  alias?: string; // example: getPostComments
  immutable?: boolean; // flag a post request as immutable to allow it to be cached with react-query
  description?: string;
  requestFormat?: 'json'|'form-data'|'form-url'|'binary'|'text'; // default to json if not set
  parameters?: Array<{
    name: string;
    description?: string;
    type: 'Path'|'Query'|'Body'|'Header';
    schema: ZodSchema; // you can use zod `transform` to transform the value of the parameter before sending it to the server
  }>;
  response: ZodSchema; // you can use zod `transform` to transform the value of the response before returning it
  status?: number; // default to 200, you can use this to override the sucess status code of the response (only usefull for openapi and express)
  responseDescription?: string; // optional response description of the endpoint
  errors?: Array<{
    status: number | 'default';
    description?: string;
    schema: ZodSchema; // transformations are not supported on error schemas
  }>;
}>;
```
# Full documentation

Check out the [full documentation](https://www.zodios.org) or following shortcuts.

- [API definition](https://www.zodios.org/docs/category/zodios-api-definition)
- [Http client](https://www.zodios.org/docs/category/zodios-client)
- [React hooks](https://www.zodios.org/docs/client/react)
- [Solid hooks](https://www.zodios.org/docs/client/solid)
- [API server](http://www.zodios.org/docs/category/zodios-server)
- [Nextjs integration](http://www.zodios.org/docs/server/next)

# Ecosystem

- [openapi-zod-client](https://github.com/astahmer/openapi-zod-client): generate a zodios client from an openapi specification
- [@twentyfourg/zodios-express](https://github.com/twentyfourg/zodios-express): full end to end type safety like tRPC, but for REST APIs
- [@zodios/plugins](https://github.com/ecyrbe/zodios-plugins) : some plugins for zodios
- [@zodios/react](https://github.com/ecyrbe/zodios-react) : a react-query wrapper for zodios
- [@zodios/solid](https://github.com/ecyrbe/zodios-solid) : a solid-query wrapper for zodios

# Roadmap for v11

for Zod` / `Io-Ts` :

  - By using the TypeProvider pattern we can now make zodios validation agnostic.

  - Implement at least ZodTypeProvider and IoTsTypeProvider since they both support `input` and `output` type inferrence

  - openapi generation will only be compatible with zod though

  - Not a breaking change so no codemod needed

- [x] MonoRepo:

  - Zodios will become a really large project so maybe migrate to turbo repo + pnpm

  - not a breaking change

- [ ] Transform:

  - By default, activate transforms on backend and disable on frontend (today it's the opposite), would make server transform code simpler since with this option we could make any transforms activated not just zod defaults.

  - Rationale being that transformation can be viewed as business code that should be kept on backend

  - breaking change => codemod to keep current defaults by setting them explicitly

- [x] Axios:

  - Move Axios client to it's own package `@zodios/axios` and keep `@zodios/core` with only common types and helpers

  - Move plugins to `@zodios/axios-plugins`

  - breaking change => easy to do a codemod for this

- [x] Fetch:

  - Create a new Fetch client with almost the same features as axios, but without axios dependency `@zodios/fetch`

  - Today we have fetch support with a plugin for axios instance (zodios maintains it's own axios network adapter for fetch). But since axios interceptors are not used by zodios plugins, we can make fetch implementation lighter than axios instance.

  - Create plugins package `@zodios/fetch-plugins`

  - Not sure it's doable without a lot of effort to keep it in sync/compatible with axios client

  - new feature, so no codemod needed

- [ ] React/Solid:  

   - make ZodiosHooks independant of Zodios client instance (axios, fetch)

   - not a breaking change, so no codemod needed

- [x] Client Request Config

  - uniform Query/Mutation with body sent on the config and not as a standalone object. This would allow to not do `client.deleteUser(undefined, { params: { id: 1 } })` but simply  `client.deleteUser({ params: { id: 1 } })`

  - breaking change, so a codemod would be needed, but might be difficult to implement

- [x] Mock/Tests:

  - if we implement an abstraction layer for client instance, relying on moxios to mock APIs response will likely not work for fetch implementation.

  - create a `@zodios/testing` package that work for both axios/fetch clients

  - new feature, so no breaking change (no codemod needed)

You have other ideas ? [Let me know !](https://github.com/ecyrbe/zodios/discussions)
# Dependencies

Zodios even when working in pure Javascript is better suited to be working with Typescript Language Server to handle autocompletion.
So you should at least use the one provided by your IDE (vscode integrates a typescript language server)
However, we will only support fixing bugs related to typings for versions of Typescript Language v4.5
Earlier versions should work, but do not have TS tail recusion optimisation that impact the size of the API you can declare.

Also note that Zodios do not embed any dependency. It's your Job to install the peer dependencies you need.  
  
Internally Zodios uses these libraries on all platforms :
- zod
- axios
