import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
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
