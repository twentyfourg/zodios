export { Zodios } from "./zodios.v4";
export type { ApiOf } from "./zodios.v4";
export type {
  ZodiosInstance,
  ZodiosClass,
  ZodiosConstructor,
} from "./zodios.v4";
export { ZodiosError } from "./zodios-error";
export {
  isErrorFromPath,
  isErrorFromAlias,
} from "./zodios-error.utils.v4";
export type {
  AnyZodiosMethodOptions,
  AnyZodiosRequestOptions,
  ZodiosBodyForEndpoint,
  ZodiosBodyByPath,
  ZodiosBodyByAlias,
  ZodiosHeaderParamsForEndpoint,
  ZodiosHeaderParamsByPath,
  ZodiosHeaderParamsByAlias,
  Method,
  ZodiosPathParams,
  ZodiosPathParamsForEndpoint,
  ZodiosPathParamsByPath,
  ZodiosPathParamByAlias,
  ZodiosPathsByMethod,
  ZodiosResponseForEndpoint,
  ZodiosResponseByPath,
  ZodiosResponseByAlias,
  ZodiosQueryParamsForEndpoint,
  ZodiosQueryParamsByPath,
  ZodiosQueryParamsByAlias,
  ZodiosEndpointDefinitionByPath,
  ZodiosEndpointDefinitionByAlias,
  ZodiosErrorForEndpoint,
  ZodiosErrorByPath,
  ZodiosErrorByAlias,
  ZodiosEndpointDefinition,
  ZodiosEndpointDefinitions,
  ZodiosEndpointParameter,
  ZodiosEndpointParameters,
  ZodiosEndpointError,
  ZodiosEndpointErrors,
  ZodiosOptions,
  ZodiosRequestOptions,
  ZodiosMethodOptions,
  ZodiosRequestOptionsByPath,
  ZodiosRequestOptionsByAlias,
  ZodiosPlugin,
} from "./zodios.types.v4";
export {
  PluginId,
  zodValidationPlugin,
  formDataPlugin,
  formURLPlugin,
  headerPlugin,
} from "./plugins/index.v4";

export {
  makeApi,
  makeCrudApi,
  apiBuilder,
  parametersBuilder,
  makeParameters,
  makeEndpoint,
  makeErrors,
  checkApi,
  prefixApi,
  mergeApis,
} from "./api.v4";
