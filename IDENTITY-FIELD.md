# 页首与页尾交互

座右铭见 `_includes/identity-intro.html`。背景关键词和粒子参数见 `assets/js/07-identity-field.js`。页尾的图标和姓名见 `_includes/identity-footer.html`。

- 座右铭使用当前语言的正文字体。中英文页面的点阵署名均为 Luojie Liu，优先用 Times New Roman，设备缺少该字体时回退到 Times、Liberation Serif 或系统衬线字体。
- 顶部的背景层和字符层共享纵向渐变蒙版，中线最清晰，上下边缘透明。座右铭不受该蒙版影响。
- 页尾高度由 `assets/css/identity-field.css` 控制。桌面端使用 `clamp(108px, 13.2svh, 163.2px)`，宽度不超过 600px 时为 115.2px。
- 联系区上下各留 24px。主题色、渐变和画布颜色变量也在同一份样式表中。
- 支持鼠标移动、触摸和键盘聚焦。系统启用减少动态效果时暂停持续动画，离开可见区域后画布停止绘制。
