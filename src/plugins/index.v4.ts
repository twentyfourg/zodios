import {
  formDataPlugin as baseFormDataPlugin,
} from "./form-data.plugin";
import {
  formURLPlugin as baseFormURLPlugin,
} from "./form-url.plugin";
import {
  headerPlugin as baseHeaderPlugin,
} from "./header.plugin";
import {
  zodValidationPlugin as baseZodValidationPlugin,
} from "./zod-validation.plugin";
import { PluginId, ZodiosPlugins } from "./zodios-plugins";
import type { ZodiosOptions, ZodiosPlugin } from "../zodios.types.v4";

type ValidationPluginOptions = Required<
  Pick<ZodiosOptions, "validate" | "transform" | "sendDefaults">
>;

export { PluginId, ZodiosPlugins };

export function headerPlugin(key: string, value: string): ZodiosPlugin {
  return baseHeaderPlugin(key, value) as unknown as ZodiosPlugin;
}

export function formDataPlugin(): ZodiosPlugin {
  return baseFormDataPlugin() as unknown as ZodiosPlugin;
}

export function formURLPlugin(): ZodiosPlugin {
  return baseFormURLPlugin() as unknown as ZodiosPlugin;
}

export function zodValidationPlugin(
  options: ValidationPluginOptions
): ZodiosPlugin {
  return baseZodValidationPlugin(options as any) as unknown as ZodiosPlugin;
}
