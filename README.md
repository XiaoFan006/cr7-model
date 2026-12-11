# CR7 · 3D 模型

![CR7 3D 模型](assets/cr7-preview.png)

一个足球运动员形象（C罗 / 7号）的 3D 模型，白色短裤、蓝色球袜、浅蓝球鞋，站在草皮底座上。

## 模型信息

| 项目 | 数值 |
|---|---|
| 文件 | `parts/cr7.glb.part1..4`（需合并，见下） |
| 三角面 | 1,998,478 |
| 顶点 | 1,317,903 |
| 网格 | 1 个，贴图 3 张 |
| 格式 | GLB（glTF 2.0，非 Draco） |
| 体积 | 69.5 MB（72,874,820 字节） |

## ⚠️ 下载后需要合并

模型超过单文件上传限制，被切成 4 卷存放：

```
parts/
├── cr7.glb.part1   20 MB
├── cr7.glb.part2   20 MB
├── cr7.glb.part3   20 MB
└── cr7.glb.part4   9.5 MB
```

逐卷大小、sha256 和整文件 sha256 见 `manifest.json`。

**合并方法：**

```bash
node merge-glb.mjs
```

脚本会依次从 `raw.githubusercontent.com` 拉取 4 个分卷，逐卷校验 sha256，再整卷校验，最后写出 `cr7.glb`。

合并后的完整文件 SHA-256：

```
0182d04777f90e1bd96c197db83c64435cd3667230abdfaba769472a6280ed6d
```

## 使用方式

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('cr7.glb', (gltf) => {
  scene.add(gltf.scene);
});
```

## 3D 打印

需要 STL 时，从 GLB 转换即可（几何一致）。STL 不保存材质和贴图颜色，只有三角面。

- 原始模型高度约 1.02（无单位）
- 按 1:1 打印（身高 1870 mm）缩放系数约 1838
- 按 10 cm 手办打印，缩放系数约 98

## 文件结构

```
cr7-model/
├── README.md
├── manifest.json        # 分卷清单与校验值
├── merge-glb.mjs        # 分卷合并脚本
├── assets/
│   └── cr7-preview.png
└── parts/
    ├── cr7.glb.part1
    ├── cr7.glb.part2
    ├── cr7.glb.part3
    └── cr7.glb.part4
```
