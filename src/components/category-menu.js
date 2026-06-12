// 分类菜单组件
export default function renderCategoryMenu() {
  return `
    <div class="category-menu">
      <button class="category-btn active" data-category="all">所有工具</button>
      <button class="category-btn" data-category="text">文本处理</button>
      <button class="category-btn" data-category="image">图片处理</button>
      <button class="category-btn" data-category="audio">音频处理</button>
      <button class="category-btn" data-category="video">视频处理</button>
      <button class="category-btn" data-category="other">其他处理</button>
    </div>
  `;
}
