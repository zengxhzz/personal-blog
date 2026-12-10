# 个人博客

个人前端作品集。首页的滚动图集展示 Gentle Diary 的写作界面和主题，也可以进入 VRC Transf 和微信小程序「两个人」的详情页。

[访问博客](https://personal-blog.zengxhzz.workers.dev/) · [GitHub Pages](https://zengxhzz.github.io/personal-blog/)

## 本地查看

克隆仓库后，在浏览器中打开 `index.html`。

## Cloudflare Workers Builds

推送到 GitHub 的 `main` 分支后，Cloudflare Workers Builds 会自动构建并发布 `personal-blog`。构建和发布记录可在该 Worker 的 Deployments 页面查看。

```sh
# Build command
PORTFOLIO_SITE_URL=https://personal-blog.zengxhzz.workers.dev node scripts/build-pages.mjs

# Deploy command
npx --yes wrangler@4.172.1 deploy
```

本地可设置同一个 `PORTFOLIO_SITE_URL` 并运行构建命令，静态文件输出到 `dist`。`wrangler.jsonc` 定义静态文件目录与页面路由。

## 图片来源

- 首屏摄影由 Derek Lee 拍摄。 [Unsplash 照片](https://unsplash.com/photos/grayscale-photo-of-woman-walking-on-hallway-crLZQ0DF1_Y)
- 项目图来自 Gentle Diary 的界面设计稿。 [Gentle Diary 仓库](https://github.com/zengxhzz/gentle-diary)
- 「两个人」的封面取自项目的心愿清单和二选一设计稿。VRC Transf 的耳机场景图由 AI 生成。
