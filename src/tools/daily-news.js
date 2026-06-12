// 每日新闻工具
export default {
  id: 'dailyNews',
  title: '每日新闻简讯',
  render() {
    return `
      <div class="news-container">
        <div class="loading" id="newsLoading">
          <div class="spinner"></div>
          <p>正在加载新闻...</p>
        </div>
        <div id="newsContent" style="display: none;">
          <div class="news-header">
            <h3 class="news-date" id="newsDate"></h3>
            <button class="refresh-btn" onclick="window.loadNews()">
              <i class="fas fa-sync-alt"></i> 刷新
            </button>
          </div>
          <img id="newsImage" class="news-image" src="" alt="新闻图片" style="display: none;">
          <div class="news-list" id="newsList"></div>
          <div class="news-weiyu" id="newsWeiyu"></div>
        </div>
        <div id="newsError" style="display: none; color: var(--danger-color);">
          加载新闻失败，请重试。
        </div>
      </div>
    `;
  },
  init() {
    window.loadNews = () => {
      const loadingElement = document.getElementById('newsLoading');
      const contentElement = document.getElementById('newsContent');
      const errorElement = document.getElementById('newsError');

      if (loadingElement) loadingElement.style.display = 'block';
      if (contentElement) contentElement.style.display = 'none';
      if (errorElement) errorElement.style.display = 'none';

      const url = new URL('https://v3.alapi.cn/api/zaobao');
      url.searchParams.append('token', '99ky22otr7uxw4wcvl949wsioe1wz5');
      url.searchParams.append('format', 'json');

      fetch(url)
        .then(response => response.json())
        .then(data => {
          if (data.success && data.data) {
            renderNews(data.data);
            if (loadingElement) loadingElement.style.display = 'none';
            if (contentElement) contentElement.style.display = 'block';
          } else {
            throw new Error(data.message || '加载新闻失败');
          }
        })
        .catch(error => {
          console.error('加载新闻失败:', error);
          if (loadingElement) loadingElement.style.display = 'none';
          if (errorElement) errorElement.style.display = 'block';
        });
    };

    function renderNews(newsData) {
      const dateElement = document.getElementById('newsDate');
      if (dateElement) {
        dateElement.textContent = newsData.date || '今日新闻';
      }

      const imageElement = document.getElementById('newsImage');
      if (imageElement && newsData.image) {
        imageElement.src = newsData.image;
        imageElement.alt = newsData.date + '新闻图片';
        imageElement.style.display = 'block';
      }

      const listElement = document.getElementById('newsList');
      if (listElement && newsData.news) {
        listElement.innerHTML = '';
        newsData.news.forEach((item, index) => {
          const listItem = document.createElement('div');
          listItem.className = 'news-item';
          listItem.innerHTML = `
            <span class="news-item-number">${index + 1}</span>
            ${item}
          `;
          listElement.appendChild(listItem);
        });
      }

      const weiyuElement = document.getElementById('newsWeiyu');
      if (weiyuElement && newsData.weiyu) {
        weiyuElement.textContent = newsData.weiyu;
      }
    }

    // 加载新闻
    window.loadNews();
  }
};
