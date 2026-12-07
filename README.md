# my-cli-tool

一个命令行工具的多语言实现示例，提供 Node.js + TypeScript、Python、Go 三个版本，功能一致（`--help`、`--version`、`--name`）。

## 目录结构

```
.
├── src/              # Node.js + TypeScript 实现（根目录）
│   └── index.ts
├── python/           # Python 实现（标准库 argparse）
│   └── main.py
├── go/               # Go 实现（标准库 flag）
│   └── main.go
├── package.json
├── tsconfig.json
└── .gitignore
```

## Node.js + TypeScript

环境要求 Node.js >= 18。

```bash
npm install
npm run dev -- --name world
npm run build
npm start -- --help
```

| 选项 | 说明 |
| --- | --- |
| `-h, --help` | 显示帮助 |
| `-v, --version` | 显示版本号 |
| `--name <n>` | 指定问候对象，默认 `world` |

## Python

见 [python/README.md](python/README.md)，仅依赖标准库。

## Go

见 [go/README.md](go/README.md)，仅依赖标准库。

## License

MIT
