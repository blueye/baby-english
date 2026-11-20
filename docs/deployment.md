# 打包与部署

把本机的代码和资源打成 zip，拿到别的机器上解压、安装依赖后运行。

## 打包

在本机项目根目录运行：

```bash
python3 tools/package_source.py
```

生成 `release/baby-english-source-<时间>.zip`（约 28 MB），解压后是一个 `baby-english/` 目录。包里是当前工作区的全部代码、课程数据、图片音频、生成脚本和文档，未提交的改动也在内；不包含 `.git`、`node_modules`、`dist`、日志、编辑器配置和 `.env` 文件。

- `-o <路径>`：指定 zip 的输出位置
- `--dry-run`：只列出要打包的文件，不生成 zip

## 目标机器要求

- Node.js 18 或更高（已在 22 上验证），自带 npm
- 能访问 npm 仓库来安装依赖；国内网络可先执行 `npm config set registry https://registry.npmmirror.com`
- 只运行网站不需要 Python 和 ffmpeg，它们只在重新生成图片、音频（`tools/` 下的脚本）时才用到

## 解压并安装依赖

```bash
unzip baby-english-source-<时间>.zip
cd baby-english
npm ci
```

`npm ci` 严格按 `package-lock.json` 安装，依赖版本和本机一致。没有 `unzip` 命令时可以用 `python3 -m zipfile -e baby-english-source-<时间>.zip .` 解压。

## 运行

### 方式一：开发服务器

```bash
BROWSER=none npm run dev
```

监听 `0.0.0.0:3000`，同一局域网内用 `http://<机器 IP>:3000` 访问。`BROWSER=none` 让它启动时不去打开浏览器，在服务器上建议加上。3000 端口被占用时会直接报错退出，可以换一个端口：`npm run dev -- --port 3100`。

### 方式二：构建成静态文件（长期使用推荐）

```bash
npx vite build
npx vite preview --host 0.0.0.0 --port 3000
```

构建结果在 `dist/`，是纯静态文件，加载比开发服务器快。不要用 `npm run build`：它会先跑 tsc 类型检查，项目里有遗留的类型错误，会在这一步失败；`npx vite build` 跳过类型检查直接构建，不影响运行。

也可以把 `dist/` 交给 nginx 等静态服务器。页面用的是前端路由（如 `/lesson/s1-colors-1`），找不到的路径要回退到 `index.html`，否则刷新课程页会 404：

```nginx
server {
    listen 80;
    root /path/to/baby-english/dist;
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 注意事项

- 学习进度、星星和贴纸存在每个浏览器自己的 localStorage 里，不在服务器上，也不在 zip 里。换机器、换地址或端口访问时，进度从头开始。
- 浏览器要求用户先点一下页面才能出声，故事开头的"播放故事"按钮就是为此准备的。
- 更新版本时，在本机重新打包，解压到一个新目录，`npm ci` 并重新构建后再切换过去。直接解压覆盖旧目录会留下已经删除的旧文件。
