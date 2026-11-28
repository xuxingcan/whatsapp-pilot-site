# WhatsApp Pilot 介绍网站

可独立发布到 **GitHub Pages** 的静态介绍网站。首次打开默认英文，右上角可以切换简体中文；访客的选择保存在浏览器中。无需安装网页依赖或配置服务器。

## 本地预览

安装 Node.js 20 或更新版本，在此目录运行：

```powershell
npm run dev
```

浏览器打开终端显示的地址，默认为 `http://127.0.0.1:4173/`。端口被占用时可使用 `npm run dev -- --port 4174`。按 `Ctrl+C` 关闭预览。

## 填写链接

编辑 `site-config.js`：

```js
window.PILOT_SITE = Object.freeze({
  repositoryUrl: '', // 你的公开 GitHub 仓库，例如 https://github.com/你的用户名/仓库名
  downloadUrl: '',   // Windows 安装包的公开 HTTPS 下载链接
  version: '0.1.0'
});
```

链接按要求暂时留空，不会伪装成已经发布或提交成功。创建仓库、上传安装包后，再填写实际链接。`repositoryUrl` 填仓库首页，不要填 `/issues` 或 `/releases` 页面；可直接使用本网站的公开仓库收集反馈。此配置文件会公开发布，只放公开信息，不放访问令牌或密码。

可以在 GitHub 仓库的 **Releases → Draft a new release** 中上传 Windows 安装包，再复制文件下载地址到 `downloadUrl`。如果分享免安装版本，应压缩完整的程序目录，不要只上传单个 `.exe`。

## 发布到 GitHub Pages

1. 在 GitHub 创建一个公开仓库，例如 `whatsapp-pilot-site`。
2. **只将此 `website` 目录里面的内容放到新仓库根目录**，包括隐藏的 `.github` 和 `.nojekyll`。仓库根目录应直接看到 `index.html`，不要再套一层 `website` 文件夹。无需上传客户端项目、登录数据、`node_modules` 或 `.runtime`。
3. 将这些文件提交到 `main` 分支。如果使用其他默认分支，修改 `.github/workflows/pages.yml` 中的 `branches: [main]`。
4. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
5. 在 **Actions → Publish website to GitHub Pages** 中点击 **Run workflow**。之后更新 `main` 分支会自动重新发布。
6. 部署完成后，在 **Settings → Pages** 查看网站地址，通常是 `https://你的用户名.github.io/仓库名/`。

页面使用相对资源路径，支持 GitHub Pages 的仓库子路径，也可绑定自己的域名。发布流程只上传网页文件和 `assets`，不上传说明文档、预览脚本或反馈模板。

## 意见反馈

仓库内已包含中英文「问题反馈」和「功能建议」表单。确认 **Settings → General → Features → Issues** 已开启，填写 `repositoryUrl` 后即可使用网页的反馈入口。用户需登录 GitHub 才能提交，公开仓库内的反馈公开可见。

## 文件说明

- `index.html`：页面结构和默认英文内容。
- `styles.css`：桌面及手机样式。
- `app.js`：中英文切换和页面交互。
- `site-config.js`：下载、仓库链接和版本号。
- `assets/`：网站图片与图标。
- `.github/workflows/pages.yml`：GitHub Pages 自动发布。
- `.github/ISSUE_TEMPLATE/`：中英文反馈表单。
- `scripts/serve.cjs`：只供本地预览的静态服务器，不会发布。

GitHub 发布配置参考：[使用自定义工作流部署 GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
