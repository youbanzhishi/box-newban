// 主入口文件
import './styles/main.css';
import renderHeader from './components/header.js';
import renderHero from './components/hero.js';
import renderCategoryMenu from './components/category-menu.js';
import renderFooter from './components/footer.js';
import { initToolGrid } from './components/tool-grid.js';
import { initModal } from './components/modal.js';

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 渲染页面结构
  renderPageStructure();
  
  // 初始化功能
  initToolGrid();
  initModal();
});

// 渲染页面结构
function renderPageStructure() {
  // 渲染头部
  const headerContainer = document.getElementById('header-container');
  if (headerContainer) {
    headerContainer.innerHTML = renderHeader();
  }

  // 渲染英雄区域
  const heroContainer = document.getElementById('hero-container');
  if (heroContainer) {
    heroContainer.innerHTML = renderHero();
  }

  // 渲染分类菜单
  const categoryContainer = document.getElementById('category-container');
  if (categoryContainer) {
    categoryContainer.innerHTML = renderCategoryMenu();
  }

  // 渲染页脚
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    footerContainer.innerHTML = renderFooter();
  }
}

// 暴露convertVideo2到全局（原来在index.html中）
window.convertVideo2 = function() {
  alert('视频转换功能需要后端支持，将在后续版本实现');
};
