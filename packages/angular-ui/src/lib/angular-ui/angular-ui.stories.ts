import type { Meta, StoryObj } from '@storybook/angular';
import { AngularUi } from './angular-ui';

const meta: Meta<AngularUi> = {
  title: 'AngularUi',
  component: AngularUi,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
  args: {},
};

export default meta;
type Story = StoryObj<AngularUi>;

export const Default: Story = {
  args: {},
};
