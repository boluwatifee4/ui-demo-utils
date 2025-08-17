import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.@(mdx|stories.@(js|jsx|ts|tsx))'],

  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],

  framework: {
    name: '@storybook/angular',
    options: {},
  },

  docs: {
    autodocs: true
  },

  webpackFinal: async (config) => {
    // Exclude test files from compilation
    config.module = config.module || {};
    config.module.rules = config.module.rules || [];

    // Add rule to exclude test files
    config.module.rules.push({
      test: /\.spec\.ts$/,
      use: 'ignore-loader'
    });

    return config;
  }
};

export default config;

// To customize your webpack configuration you can use the webpackFinal field.
// Check https://storybook.js.org/docs/react/builders/webpack#extending-storybooks-webpack-config
// and https://nx.dev/recipes/storybook/custom-builder-configs
