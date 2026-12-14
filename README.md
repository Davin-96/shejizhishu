# 设计之书 · The Design Encyclopedia

一个可交互的设计百科 Web 应用：暗色底、黑白灰基调 + 可切换点缀色，涵盖封面、目录、条目阅读、主题演示等多视图。

## 在线预览

GitHub Pages：<https://davin-96.github.io/shejizhishu/>

## 使用方式

- 直接打开 `index.html`（即零依赖单文件版，965 KB，含全部 CSS/JS/数据），无需联网、无需构建。
- `设计之书-单文件版.html` 与 `index.html` 内容完全一致，便于按中文名取用。

## 仓库结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | Pages 入口，零依赖单文件版 |
| `设计之书-单文件版.html` | 同上，中文命名副本 |
| `设计之书.html` | 源码入口，通过相对路径引用 css/ 与 js/ |
| `css/` | `base.css`（基础框架）、`book.css`（书籍排版） |
| `js/` | 13 个模块：应用逻辑、数据、多语言、主题、增强效果等 |
| `.nojekyll` | 关闭 Jekyll 处理，确保 Pages 直接托管 |

## 说明

本项目为静态站点，所有内容在浏览器本地运行，不涉及后端与用户数据。
