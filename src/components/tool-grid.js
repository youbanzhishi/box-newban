// 工具网格组件
import tools from '../data/tools.js';

let currentCategory = 'all';

// 渲染工具卡片
function createToolCard(tool) {
  const card = document.createElement('div');
  card.className = 'tool-card';
  card.dataset.tool = tool.id;
  card.dataset.category = tool.category;

  card.innerHTML = `
    <div class="tool-card-header">
      <i class="fas fa-${tool.icon}"></i>
      <h3>${tool.title}</h3>
    </div>
    <div class="tool-card-body">
      <p>${tool.description}</p>
      <button class="tool-btn" onclick="window.openTool('${tool.id}')">${tool.button_text}</button>
    </div>
  `;

  return card;
}

// 创建更多工具卡片
function createMoreToolCard() {
  const card = document.createElement('div');
  card.className = 'tool-card';

  card.innerHTML = `
    <div class="tool-card-header">
      <i class="fas fa-plus-circle"></i>
      <h3>更多工具</h3>
    </div>
    <div class="tool-card-body">
      <p>我们持续开发更多实用工具，敬请期待！</p>
      <button class="tool-btn" disabled>即将上线</button>
    </div>
  `;

  return card;
}

// 渲染工具网格
export function renderTools(category) {
  const toolsGrid = document.querySelector('.tools-grid');
  if (!toolsGrid) return;
  
  toolsGrid.innerHTML = '';

  const filteredTools = category === 'all' ? tools : tools.filter(tool => tool.category === category);

  filteredTools.forEach(tool => {
    const toolCard = createToolCard(tool);
    toolsGrid.appendChild(toolCard);
    setTimeout(() => toolCard.classList.add('entering'), 10);
  });

  if (category === 'all') {
    const moreToolCard = createMoreToolCard();
    toolsGrid.appendChild(moreToolCard);
    setTimeout(() => moreToolCard.classList.add('entering'), 10);
  }
}

// 设置分类按钮事件
export function setupCategoryButtons() {
  const categoryBtns = document.querySelectorAll('.category-btn');
  if (!categoryBtns.length) return;

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      categoryBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const category = this.dataset.category;
      currentCategory = category;

      const toolCards = document.querySelectorAll('.tool-card');
      toolCards.forEach(card => {
        card.classList.remove('entering');
        card.classList.add('leaving');
      });

      setTimeout(() => {
        renderTools(category);
      }, 400);
    });
  });
}

// 初始化工具网格
export function initToolGrid() {
  renderTools(currentCategory);
  setupCategoryButtons();
}

export default {
  renderTools,
  setupCategoryButtons,
  initToolGrid
};
