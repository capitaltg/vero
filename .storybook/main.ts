import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    // Docs is configured on its own below, so Essentials leaves it out.
    { name: '@storybook/addon-essentials', options: { docs: false } },
    // remark-gfm adds GitHub-flavored Markdown to MDX pages: tables, strikethrough, task
    // lists and autolinks. Storybook 8's MDX doesn't support them without it.
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  // Storybook loads vite.config.ts, which includes the library's declaration-file plugin.
  // Storybook doesn't need .d.ts files, and the plugin fails on React type paths here.
  viteFinal: config => ({
    ...config,
    plugins: (config.plugins ?? [])
      .flat(3)
      .filter(plugin => !(plugin && 'name' in plugin && plugin.name === 'unplugin-dts')),
  }),
};

export default config;
