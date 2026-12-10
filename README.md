# 个人博客

个人前端作品集。首页的滚动图集展示 Gentle Diary 的写作界面和主题，也可以进入 VRC Transf 和微信小程序「两个人」的详情页。

[访问博客](https://personal-blog.zengxhzz.workers.dev/) · [GitHub Pages](https://zengxhzz.github.io/personal-blog/)

## 本地查看

克隆仓库后，在浏览器中打开 `index.html`。

## Cloudflare 构建

在 PowerShell 中设置 `$env:PORTFOLIO_SITE_URL` 为生产站点的 HTTPS 地址，然后运行 `node scripts/build-pages.mjs`。将 `dist` 内的文件压缩成 ZIP，确保 `index.html` 位于压缩包根目录，再通过 Cloudflare Workers 的静态文件上传发布。

Cloudflare Pages 也可用 `node scripts/build-pages.mjs` 构建，输出目录为 `dist`。Pages 会自动提供 `CF_PAGES_URL`，构建脚本用它生成站点地图和页面元数据。

## 图片来源

- 首屏摄影由 Derek Lee 拍摄。 [Unsplash 照片](https://unsplash.com/photos/grayscale-photo-of-woman-walking-on-hallway-crLZQ0DF1_Y)
- 项目图来自 Gentle Diary 的界面设计稿。 [Gentle Diary 仓库](https://github.com/zengxhzz/gentle-diary)
