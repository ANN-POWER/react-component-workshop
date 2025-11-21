import type { Meta, StoryObj } from '@storybook/react';
import { Menu } from './index';

const meta: Meta<typeof Menu> = {
  title: 'Navigation/Menu',
  component: Menu,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '这是一个导航菜单组件，支持水平和垂直布局，可以包含链接或按钮类型的菜单项。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    vertical: {
      control: 'boolean',
      description: '是否为垂直布局',
    },
    activeItemId: {
      control: 'text',
      description: '当前激活的菜单项ID',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Menu>;

const menuItems = [
  { id: '1', label: '首页', href: '#' },
  { id: '2', label: '产品', href: '#' },
  { id: '3', label: '关于我们', href: '#' },
  { id: '4', label: '联系我们', href: '#' },
];

export const Horizontal: Story = {
  args: {
    items: menuItems,
    vertical: false,
  },
};

export const Vertical: Story = {
  args: {
    items: menuItems,
    vertical: true,
  },
};

export const WithActiveItem: Story = {
  args: {
    items: menuItems,
    activeItemId: '2',
    vertical: false,
  },
};

const menuItemsWithActions = [
  { id: '1', label: '首页', onClick: () => console.log('Home clicked') },
  { id: '2', label: '产品', onClick: () => console.log('Products clicked') },
  { id: '3', label: '关于我们', onClick: () => console.log('About clicked') },
  { id: '4', label: '联系我们', onClick: () => console.log('Contact clicked') },
];

export const WithActions: Story = {
  args: {
    items: menuItemsWithActions,
    vertical: false,
  },
};