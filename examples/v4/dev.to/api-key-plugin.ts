import { ZodiosPlugin } from "../../../src/index.v4";

export interface ApiKeyPluginConfig {
  getApiKey: () => Promise<string>;
}

export function pluginApiKey(provider: ApiKeyPluginConfig): ZodiosPlugin {
  return {
    request: async (_, config) => {
      return {
        ...config,
        headers: {
          ...config.headers,
          "api-key": await provider.getApiKey(),
        },
      };
    },
  };
}
