# Identity Field V5 — 宽幅慢速流光 / 全宽浅横幅

基于 V4，保留双 L 标志、个人文字及原站日夜主题。
已安装 V2/V3：替换 assets/js/07-identity-field.js 和 assets/css/identity-field.css。
尚未安装：使用首次安装包或完整网站包。

## V4 参数
- tipWidth 18 px（V3 的 3 倍）
- wakeWidth 270 px（V3 的 5 倍）
- headBrightness 1.00 / tailBrightness 0.90（名义光场强度，尾部随时间自然衰减）
- wakeLife 2.96 s；rainLife 3.8 s；rainSpeed 41 px/s
- rainMin / rainMax 5200 / 9200 ms；breathPeriod 11.2 s；scanPeriod 34 s
- timeScale .5（弹性回位时间尺度）
- --ll-gain：日间 .84，夜间 1；日间略降粒子亮度，中心文字有柔和背衬。
- 首尾容器横向全宽 100%，纵向高度 25svh（可视屏幕的四分之一）。顶部最小 210px（手机 220px），尾部最小 150px；版权栏另外计算。
- 光尾的数学扩散尺度为 270px，超出容器的部分被裁切；不会溢出页面。

## 验证
Chromium 独立预览已验证 1440×960 时两个横幅均为 1440×240；390×844 时顶部为 390×220、尾部为 390×211。日夜切换、中文切换、鼠标及模拟触摸通过。未进行真实手机或 GitHub Pages 线上部署。

V5 保持 V4 的 FX 动画参数不变，仅调整布局、署名尺寸和点阵采样间距。
