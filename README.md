# React Component Workshop

一个 React 组件开发平台，用于团队协作开发和可视化测试 React 组件。


## 📦 安装依赖

```bash
npm install
```

## ▶️ 启动 Storybook 开发服务器

```bash
npm run storybook
```

这将在本地启动 Storybook 开发服务器，默认地址为 http://localhost:6006

## 📁 项目结构

```
react-component-workshop/
├── .storybook/                 # Storybook 配置
├── src/
│   ├── components/             # 共享组件库
│   │   ├── Button/             # Button 组件示例
│   │   │   ├── index.tsx       # 组件主文件
│   │   │   ├── index.module.css# 组件样式
│   │   │   └── Button.stories.ts # 组件故事文件
│   │   └── index.ts            # 组件库入口
├── package.json
└── README.md
```

## ➕ 创建新组件

1. 在 `src/components/` 目录下创建新的组件文件夹，例如 `MyComponent/`
2. 在组件文件夹中创建以下文件：
   - `index.tsx` - 组件主文件
   - `index.module.css` - 组件样式文件
   - `ComponentName.stories.ts` - Storybook 故事文件

### 组件主文件示例 (`index.tsx`)

```tsx
import styles from './index.module.css';

interface MyComponentProps {
  // 定义组件 props
}

export const MyComponent: React.FC<MyComponentProps> = ({ 
  // 解构 props
}) => {
  // 组件实现
  return (
    <div className={styles.container}>
      {/* 组件内容 */}
    </div>
  );
};
```

### 组件样式文件示例 (`index.module.css`)

```css
.container {
  /* 组件样式 */
}
```

### 组件故事文件示例 (`ComponentName.stories.ts`)

```ts
import type { Meta, StoryObj } from '@storybook/react';
import { MyComponent } from './index';

const meta: Meta<typeof MyComponent> = {
  title: 'UI/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
  args: {
    // 默认参数
  },
};
```

## 📝 组件开发规范

### 文件结构要求

每个组件必须包含以下文件：
1. 组件主文件 (`index.tsx`)
2. 样式文件 (`index.module.css`)
3. Storybook 故事文件 (`Component.stories.ts`)

### 命名规范

- 组件文件夹使用大驼峰命名法 (PascalCase)
- 组件名称与文件夹名称一致
- 故事文件命名为 `组件名.stories.ts`

### Props 规范

- 使用 TypeScript 接口定义组件 props
- 为每个 prop 提供默认值（如果适用）
- 添加适当的注释说明每个 prop 的用途

## 📚 文档生成

Storybook 会自动生成组件文档。通过 `tags: ['autodocs']` 配置，可以自动生成组件的属性表格和使用示例。

## ☁️ 部署 Storybook

要构建静态版本的 Storybook 以进行部署，请运行：

```bash
npm run build-storybook
```

这会在 `storybook-static/` 目录中生成一个可部署的静态站点。

你可以将此目录的内容部署到任何静态站点托管服务，如：
- Vercel
- Netlify
- GitHub Pages
- AWS S3

### 部署到 GitHub Pages 示例

1. 安装 `gh-pages` 依赖：

```bash
npm install gh-pages --save-dev
```

2. 在 `package.json` 中添加部署脚本：

```json
{
  "scripts": {
    "deploy-storybook": "npm run build-storybook && gh-pages -d storybook-static"
  }
}
```

3. 运行部署命令：

```bash
npm run deploy-storybook
```

## 👥 团队协作建议

1. 每个组件开发完成后，在 Storybook 中预览效果
2. 编写完整的故事覆盖不同状态和属性组合
3. 使用 Storybook 的文档功能记录组件使用方法
4. 定期更新和维护组件文档