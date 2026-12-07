# Go 实现

my-cli-tool 的 Go 版本，仅依赖标准库（flag）。

## 环境要求

- Go >= 1.22

## 运行（无需编译）

```bash
go run . --name world
go run . --help
go run . --version
```

## 编译

```bash
go build -o my-cli .
./my-cli --name world
```
