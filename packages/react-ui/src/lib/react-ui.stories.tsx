import type { Meta, StoryObj } from '@storybook/react';
import { ReactUi } from './react-ui';
import { expect, within } from '@storybook/test';

const meta = {
  component: ReactUi,
  title: 'ReactUi',
} satisfies Meta<typeof ReactUi>;
export default meta;

type Story = StoryObj<typeof ReactUi>;

export const Primary = {
  args: {},
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/ReactUi/gi)).toBeTruthy();
  },
} satisfies Story;
