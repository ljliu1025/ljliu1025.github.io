# V6.0 迁移说明

1. 保留原仓库及提交历史。先创建 `v6-modular` 分支，或下载备份。
2. 解压 V6.0 ZIP，将里面的文件和目录复制到仓库根目录（包括隐藏的 `.github`、`.gitignore`）。
3. 确认新 `assets/images/` 中图片齐全后，删除根目录旧的 `honor*.jpg`、`project*.jpg`、`research*.png`、`portrait.jpg` 和旧 `life/`。不要删除 `.git`。
4. 使用 GitHub Desktop 或 Git 提交所有新增、修改及删除操作。不要只上传 index.html。
5. 合并到 main 后，Settings → Pages → Build and deployment 选择 Deploy from a branch → main → / (root) → Save。不要添加 `.nojekyll`。
6. 等待 Pages 部署成功，打开网站检查照片、导航、语言切换、主题切换、筛选、画廊和论文链接。
7. 如果部署失败，查看 Actions 中 Pages 构建日志；必要时回退该次提交。

注意：直接双击源码 index.html 不会渲染 Liquid。可先打开独立预览 ZIP 中的 index.html（解压后保留 assets）。
