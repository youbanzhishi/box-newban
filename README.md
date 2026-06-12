# Box 工具百宝箱

基于 Vite + ES Modules 重构的多功能在线工具集静态网站。

## 功能特点

- 🎨 **模块化架构**：每个工具独立模块，方便维护和扩展
- 📦 **Vite 构建**：快速的开发体验和优化的生产构建
- 🎯 **完全兼容**：界面和功能与原版完全一致
- 🔧 **易于扩展**：新增工具只需创建新模块并注册

## 项目结构

```
box-refactored/
├── index.html              # Vite入口HTML
├── package.json            # 项目配置
├── vite.config.js          # Vite配置
├── public/
│   ├── css/
│   │   └── video-js.css    # video.js样式
│   └── libs/               # 第三方库
│       ├── hls.js
│       ├── bpmn-viewer.development.js
│       ├── qrcode.min.js
│       ├── tesseract.min.js
│       ├── video.min.js
│       └── flv.min.js
├── src/
│   ├── main.js             # 入口JS
│   ├── data/
│   │   ├── tools.js        # 工具元数据
│   │   └── tv-channels.js  # TV频道数据
│   ├── components/
│   │   ├── header.js       # 头部组件
│   │   ├── hero.js         # 英雄区域组件
│   │   ├── category-menu.js # 分类菜单组件
│   │   ├── tool-grid.js    # 工具网格组件
│   │   ├── modal.js        # 模态框管理器
│   │   └── footer.js       # 页脚组件
│   ├── tools/              # 工具模块
│   │   ├── registry.js     # 工具注册表
│   │   ├── image-to-word.js
│   │   ├── image-compressor.js
│   │   ├── image-resize.js
│   │   ├── image-watermark.js
│   │   ├── compound-calculator.js
│   │   ├── reverse-compound-calculator.js
│   │   ├── qr-generator.js
│   │   ├── pdf-tools.js
│   │   ├── m3u8-downloader.js
│   │   ├── video-converter.js
│   │   ├── lrc-to-srt.js
│   │   ├── text-encrypt.js
│   │   ├── html-compressor.js
│   │   ├── url-shortener.js
│   │   ├── bpm-calculator.js
│   │   ├── reverb-calculator.js
│   │   ├── compressor-release.js
│   │   ├── music-release.js
│   │   ├── live-stream.js
│   │   ├── tv-channels.js
│   │   ├── daily-news.js
│   │   ├── workflow-system.js
│   │   └── fc-games.js
│   └── styles/
│       ├── main.css        # 主样式入口
│       ├── variables.css   # CSS变量
│       ├── base.css        # 基础重置
│       ├── layout.css      # 布局样式
│       ├── utilities.css   # 工具类
│       ├── components/     # 组件样式
│       │   ├── header.css
│       │   ├── hero.css
│       │   ├── tool-card.css
│       │   ├── category-menu.css
│       │   ├── modal.css
│       │   └── footer.css
│       └── tools/          # 工具专属样式
│           ├── bpm-calculator.css
│           ├── tv-channels.css
│           ├── news.css
│           ├── fc-games.css
│           ├── html-compressor.css
│           ├── compound-calculator.css
│           ├── reverb-calculator.css
│           ├── compressor-release.css
│           └── workflow-system.css
└── README.md
```

## 工具列表

共 22 个工具：

- **图片处理**：图片转Word、图片无损压缩、图片尺寸调整、图片添加水印
- **文本处理**：二维码生成、PDF工具包、LRC转SRT、文本加密解密、HTML压缩、短链生成
- **视频处理**：m3u8视频下载、视频转换、在线直播、在线看电视
- **音频处理**：歌曲BPM计算器、混响时间计算器、释放时间计算器、音乐发行查询
- **其他工具**：复利计算器、复利逆推计算器、每日新闻、工作流系统、FC在线游戏

## 安装和运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 添加新工具

1. 在 `src/tools/` 目录下创建新的工具模块：

```javascript
// src/tools/my-tool.js
export default {
  id: 'myTool',
  title: '我的工具',
  render() {
    return `
      <div class="form-group">
        <label>工具内容</label>
        <input type="text" id="myInput">
      </div>
      <div class="form-actions">
        <button onclick="window.myToolAction()">执行</button>
      </div>
    `;
  },
  init() {
    window.myToolAction = () => {
      // 工具逻辑
    };
  }
};
```

2. 在 `src/tools/registry.js` 中注册：

```javascript
import myTool from './my-tool.js';

const registry = {
  // ... 其他工具
  myTool
};

export default registry;
```

3. 在 `src/data/tools.js` 中添加工具元数据：

```javascript
{
  id: 'myTool',
  title: '我的工具',
  icon: 'tool-icon',
  description: '工具描述',
  category: 'text', // text/image/video/audio/other
  button_text: '使用工具'
}
```

## 技术栈

- **构建工具**：Vite 5
- **模块系统**：ES Modules
- **样式**：CSS Variables + CSS Modules 风格
- **UI库**：FontAwesome 6
- **视频播放**：video.js, hls.js, flv.js
- **OCR识别**：Tesseract.js
- **工作流**：BPMN.js
- **二维码**：QRCode.js

## 注意事项

- 第三方库通过 CDN 或本地文件引入，不做 npm 安装
- `video-js.css` 需要放在 `public/css/` 目录下
- 跳转类工具（musicRelease、fcGames）使用 `skipModal: true` 属性
- 播放器清理函数通过命名导出供 modal.js 调用

## 许可证

MIT
