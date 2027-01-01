# 刘罗杰的个人主页与作品集

## 直接预览

完整解压后，双击同级的 `preview.html`。保留 `assets/` 所在的位置，图片、字体和脚本均可离线加载。外部论文链接和社交主页需要联网。

## 更新内容

| 页面位置 | 源文件 |
| --- | --- |
| 顶部导航与座右铭 | `_includes/header.html`、`_includes/identity-intro.html` |
| 个人简介、数据和教育背景 | `_includes/home.html`、`_includes/metrics.html`、`_includes/education.html` |
| 实习经历 | `_includes/experience.html` |
| 新媒体作品集 | `_includes/portfolio.html` |
| 科研与论文 | `_includes/research.html` |
| 荣誉奖项与竞赛 | `_includes/honors.html`、`_includes/competition.html` |
| 校园生活与联系 | `_includes/life.html`、`_includes/contact.html` |
| 页尾点阵署名 | `_includes/identity-footer.html` |
| 模块顺序 | `index.html` |
| 图片和证书 | `assets/images/` |

头像和自我介绍照片共用 `assets/images/avatar.jpg`。生活相册里的日期单独放在 `<small>` 中，标题只写活动内容。

编辑作品集时，直接搜索案例标题。每个案例由选项卡、项目说明、主数据和三条补充数据组成。更新数字时保留时间范围及比较对象。每个可翻译的标签需要同步修改 `data-zh`、`data-en` 和标签中的默认英文。新增案例时，按钮的 `aria-controls` 对应案例的 `id`，案例的 `aria-labelledby` 对应按钮的 `id`。

## 本地检查

在项目根目录用 Python 3 运行以下命令，重新生成本地预览并检查引用。

```sh
python3 scripts/preview.py
python3 scripts/check_site.py
```

预览脚本处理当前项目使用的基础模板语法。需要使用完整的 Jekyll 环境时，安装 Ruby 和 Bundler 后运行以下命令。

```sh
bundle install
ruby scripts/serve.rb
```

浏览器打开 `http://localhost:4000`。发布时使用根目录的 Jekyll 源文件，详见 [更新说明](MIGRATION.md)。本地预览页不参与线上构建。

## 字体与素材

西文使用 DM Sans，中文使用 Noto Sans CJK SC 的站内字符子集。新增的字符如未包含在子集中，会使用系统中文字体。字体和授权文本位于 `assets/fonts/`。个人照片、证书与研究图片保留各自的权利归属。
