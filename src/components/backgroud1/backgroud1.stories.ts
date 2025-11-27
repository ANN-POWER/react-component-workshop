// src/components/Background1/Background1.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Background1 } from './index';

const meta: Meta<typeof Background1> = {
  title: 'Components/Background1',
  component: Background1,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['horizontal', 'vertical', 'square'],
      description: '布局形状',
    },
    size: {
      control: 'radio',
      options: ['small', 'medium', 'large'],
      description: '尺寸',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Background1>;

export const Horizontal: Story = {
  args: {
    variant: 'horizontal',
    size: 'medium',
    children: '横向背景',
  },
};

export const Vertical: Story = {
  args: {
    variant: 'vertical',
    size: 'medium',
    children: '竖向背景',
  },
};

export const Square: Story = {
  args: {
    variant: 'square',
    size: 'medium',
    children: '方块背景',
  },
};