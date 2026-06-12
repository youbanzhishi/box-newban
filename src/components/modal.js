// 模态框管理器
import registry from '../tools/registry.js';
import { cleanupTV } from '../tools/tv-channels.js';
import { cleanupM3u8 } from '../tools/m3u8-downloader.js';

let currentTool = null;

// 打开工具模态框
export function openTool(toolId) {
  const tool = registry[toolId];
  if (!tool) {
    document.getElementById('modalTitle').textContent = '功能开发中';
    document.getElementById('modalBody').innerHTML = '<p>该功能正在开发中，敬请期待！</p>';
    document.getElementById('toolModal').style.display = 'block';
    return;
  }

  // 特殊处理：不需要弹窗的工具
  if (tool.skipModal && tool.action) {
    tool.action();
    return;
  }

  // 渲染模态框
  document.getElementById('modalTitle').textContent = tool.title;
  document.getElementById('modalBody').innerHTML = tool.render();
  document.getElementById('toolModal').style.display = 'block';
  currentTool = toolId;

  // 调用工具初始化
  if (tool.init) {
    tool.init();
  }
}

// 关闭模态框
export function closeModal() {
  document.getElementById('toolModal').style.display = 'none';
  
  // 清理资源
  if (currentTool === 'tvChannels') {
    cleanupTV();
  } else if (currentTool === 'm3u8Downloader') {
    cleanupM3u8();
  }
  
  currentTool = null;
}

// 初始化模态框事件
export function initModal() {
  // 点击模态框外部关闭
  window.onclick = function(event) {
    const modal = document.getElementById('toolModal');
    if (event.target === modal) {
      closeModal();
    }
  };
}

// 暴露到全局
window.openTool = openTool;
window.closeModal = closeModal;

export default {
  openTool,
  closeModal,
  initModal
};
