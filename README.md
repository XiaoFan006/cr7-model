# cr7-model

3D 模型（GLB）源文件，约 69.5 MB，1 个网格 / 1,317,903 顶点 / 1,998,478 三角面。

## 文件结构

模型超过 GitHub 单文件 100 MB 上限，也不适合用 git-lfs，所以按 20 MB 分卷存放：

| 文件 | 大小 |
|---|---|
| `parts/cr7.glb.part1..part4` | 20 MB × 3 + 9.5 MB |
| `manifest.json` | 分卷清单、逐卷 sha256、整卷 sha256 |

## 合并还原

```bash
node merge-glb.mjs
```

脚本会依次从 `raw.githubusercontent.com` 拉取 4 个分卷，逐卷校验 sha256，再整卷校验，最后写出 `cr7.glb`。

整卷 sha256：`0182d04777f90e1bd96c197db83c64435cd3667230abdfaba769472a6280ed6d`

## 关于 STL

STL 由 GLB 转换而来，两者几何一致。STL 格式不保存材质和贴图颜色，只有三角面。
