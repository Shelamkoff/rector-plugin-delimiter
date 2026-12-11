import type {} from './locale/keys.js'
/**
 * Create the immutable Delimiter v2 definition.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('../../plugin-kit/types.js').BlockPluginDefinition<Record<string, never>>}
 */
export function createDelimiterPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<Record<string, never>>;
