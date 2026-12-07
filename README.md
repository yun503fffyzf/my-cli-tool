# my-cli-tool

一个使用 Node.js + TypeScript 构建的命令行工具脚手架。

## 环境要求

- Node.js >= 18
- npm（或 pnpm / yarn）

## 快速开始

安装依赖：

```bash
npm install
```

开发模式运行（无需编译）：

```bash
npm run dev -- --name world
```

编译：

```bash
npm run build
```

运行编译产物：

```bash
npm start -- --help
```

## 用法

```bash
my-cli [options]
```

| 选项 | 说明 |
| --- | --- |
| `-h, --help` | 显示帮助 |
| `-v, --version` | 显示版本号 |
| `--name <n>` | 指定问候对象，默认 `world` |

## 项目结构

```
.
├── src/
│   └── index.ts      # CLI 入口
├── package.json
├── tsconfig.json
└── .gitignore
```

## License

MIT
