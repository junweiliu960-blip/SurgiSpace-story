# 静态游戏部署

本版本无需登录，不保存游戏进度；昵称和答题状态仅在当前页面运行期间保留。刷新或关闭页面后重新开始。

现有 EdgeOne GitHub 项目可继续使用：
- 安装命令：npm ci
- 构建命令：npm run build
- 输出目录：dist/client

发布目录包含网页、脚本、图片和 3D 模型，不需要部署 worker、server、数据库或 /api 服务。不要直接发布源代码目录。

build:static 为 Cloudflare 备用构建，输出 dist/static；现有 EdgeOne 项目无需改用此命令。

历史存档模块和数据库不再接入游戏入口，本次不删除已有数据库内容。
