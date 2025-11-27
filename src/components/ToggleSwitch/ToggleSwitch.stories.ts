import type { Meta, StoryObj } from '@storybook/react';
import ToggleSwitch from './index';

const meta: Meta<typeof ToggleSwitch> = {
  title: 'UI/ToggleSwitch',
  component: ToggleSwitch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '这是一个 2D/3D 地图切换开关组件。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    is3D: {
      control: 'boolean',
      description: '当前模式状态，true 为 3D，false 为 2D',
    },
    disabled: {
      control: 'boolean',
      description: '是否禁用切换',
    },
    onToggle: {
      action: 'toggled',
      description: '切换事件处理函数',
    },
    className: {
      control: 'text',
      description: '自定义 CSS 类名',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ToggleSwitch>;

export const Default: Story = {
  args: {
    is3D: false,
    disabled: false,
  },
};

export const Active2D: Story = {
  args: {
    is3D: false,
  },
  parameters: {
    docs: {
      description: {
        story: '2D 模式激活状态',
      },
    },
  },
};

export const Active3D: Story = {
  args: {
    is3D: true,
  },
  parameters: {
    docs: {
      description: {
        story: '3D 模式激活状态',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    is3D: false,
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: '禁用状态',
      },
    },
  },
};

export const Disabled3D: Story = {
  args: {
    is3D: true,
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: '禁用状态下的 3D 模式',
      },
    },
  },
};