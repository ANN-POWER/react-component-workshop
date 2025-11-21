import type { Meta, StoryObj } from '@storybook/react';
import { CardMenu } from './index';

const meta: Meta<typeof CardMenu> = {
  title: 'Navigation/CardMenu',
  component: CardMenu,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '这是一个卡片风格的导航菜单组件，适用于仪表板或主页导航。每个菜单项都有标题和描述，支持图标显示。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    columns: {
      control: { type: 'range', min: 1, max: 6, step: 1 },
      description: '每行显示的列数',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardMenu>;

const menuItems = [
  { 
    id: '1', 
    title: '首页', 
    description: '返回系统首页',
    onClick: () => console.log('Home clicked')
  },
  { 
    id: '2', 
    title: '产品中心', 
    description: '浏览和管理产品',
    onClick: () => console.log('Products clicked')
  },
  { 
    id: '3', 
    title: '用户管理', 
    description: '管理系统用户',
    onClick: () => console.log('Users clicked')
  },
  { 
    id: '4', 
    title: '系统设置', 
    description: '配置系统参数',
    onClick: () => console.log('Settings clicked')
  },
  { 
    id: '5', 
    title: '数据分析', 
    description: '查看业务数据报表',
    onClick: () => console.log('Analytics clicked')
  },
  { 
    id: '6', 
    title: '帮助中心', 
    description: '获取使用帮助',
    onClick: () => console.log('Help clicked'),
    disabled: true
  },
];

export const Default: Story = {
  args: {
    items: menuItems,
    columns: 3,
  },
};

export const TwoColumns: Story = {
  args: {
    items: menuItems,
    columns: 2,
  },
};

export const SingleColumn: Story = {
  args: {
    items: menuItems.slice(0, 3),
    columns: 1,
  },
};