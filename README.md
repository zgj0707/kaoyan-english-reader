# 考研英语一历年阅读精读站

一个面向2010年至2026年考研英语一阅读理解的纯静态精读网页。零构建依赖，双击即可在本地离线使用，也可直接通过GitHub Pages在线访问，方便电脑与手机随时复盘。

当前已完整注入**2010年考研英语一四篇阅读理解**（涵盖逐句译文、主干透视、长难句四步拆解、篇首导读与高频考点词汇），并预留了2011年至2026年的数据接口。

## 核心功能

- **三种阅读模式**：支持「盲读自测」（点击任意句子展开译文与拆解）、「主干透视」（区分主谓宾主干、逻辑连接词与从句修饰成分）以及「全览精读」。
- **仅看长难句**：一键筛选本篇全部核心长难句，集中复习主干提取、翻译心法与命题提示。
- **个人生词本**：支持一键收藏高频考点词汇、按掌握状态筛选、遮盖释义自测，以及导出为Markdown笔记。
- **本地进度留存**：通过浏览器`localStorage`自动保存已读篇目、阅读模式和生词本，无需后端服务器。
- **手机端单手适配**：顶部与底部预留安全区，核心操作栏置于屏幕下方，目录与生词本以底部抽屉展开。

## 本地预览方法

- **最简单方式**：直接双击打开项目根目录下的`index.html`。
- **本地服务方式**（推荐用于手机局域网调试）：

```bash
cd kaoyan-english-reader
python -m http.server 8080
```

浏览器访问`http://localhost:8080`即可使用。

## 三步部署到GitHub Pages

1. 在GitHub新建一个仓库（例如`kaoyan-english-reader`），将本目录推送到`main`分支：

```bash
git init
git add .
git commit -m "初始化考研英语一精读站并录入2010年内容"
git branch -M main
git remote add origin https://github.com/你的用户名/kaoyan-english-reader.git
git push -u origin main
```

2. 打开仓库页面，进入`Settings`下的`Pages`，在`Build and deployment`的`Source`中选择`GitHub Actions`。
3. 推送后仓库会自动触发`.github/workflows/deploy.yml`完成部署，稍等片刻即可通过`https://你的用户名.github.io/kaoyan-english-reader/`访问。

## 如何继续录入2011年至2026年内容

1. 参考`data/years/2010.js`的结构，新建对应年份文件，例如`data/years/2011.js`，挂载到`window.KAOYAN_DATA[2011]`。
2. 在`index.html`底部按顺序引入新的脚本标签：`<script src="data/years/2011.js"></script>`。
3. 在`data/manifest.js`中将对应年份的`ready`改为`true`并补充简短`summary`。

## 个人学习说明

本站点中的译文、行文导读与长难句拆解均为原创学习笔记整理，仅作个人非商用备考与复盘交流使用。
