// 在线看电视工具
import { tvChannels } from '../data/tv-channels.js';

let tvPlayer = null;

export default {
  id: 'tvChannels',
  title: '在线看电视',
  render() {
    return `
      <div class="tv-container">
        <div class="tv-search">
          <input type="text" id="tvSearch" placeholder="搜索频道...">
          <button onclick="window.searchChannels()"><i class="fas fa-search"></i></button>
        </div>
        <div class="tv-categories">
          <div class="tv-category active" data-category="all">全部</div>
          <div class="tv-category" data-category="综合">综合</div>
          <div class="tv-category" data-category="体育">体育</div>
          <div class="tv-category" data-category="娱乐">娱乐</div>
          <div class="tv-category" data-category="新闻">新闻</div>
          <div class="tv-category" data-category="纪录片">纪录片</div>
        </div>
        <div class="tv-player-container">
          <video id="tvPlayer" class="video-js vjs-default-skin" controls preload="auto">
            <p class="vjs-no-js">您的浏览器不支持HTML5视频播放器</p>
          </video>
          <div class="tv-controls">
            <button class="btn btn-primary" onclick="window.toggleFullscreen()">
              <i class="fas fa-expand"></i> 全屏
            </button>
            <div id="currentChannel">请选择频道</div>
            <button class="btn btn-primary" onclick="window.toggleMute()">
              <i class="fas fa-volume-up"></i>
            </button>
          </div>
        </div>
        <div class="channel-list" id="channelList"></div>
      </div>
    `;
  },
  init() {
    // 初始化video.js播放器
    setTimeout(() => {
      if (typeof videojs !== 'undefined') {
        tvPlayer = videojs('tvPlayer', {
          controls: true,
          autoplay: false,
          preload: 'auto',
          fluid: true,
          playbackRates: [0.5, 1, 1.5, 2]
        });
      }
      renderChannelList(tvChannels);
      setupCategoryFilters();
    }, 100);

    window.renderChannelList = (channels) => {
      const channelList = document.getElementById('channelList');
      if (!channelList) return;
      channelList.innerHTML = '';

      channels.forEach(channel => {
        const channelItem = document.createElement('div');
        channelItem.className = 'channel-item';
        channelItem.innerHTML = `
          <img src="${channel.thumb}" alt="${channel.name}" class="channel-thumb">
          <div class="channel-info">
            <div class="channel-name">${channel.name}</div>
            <div class="channel-category">${channel.category}</div>
          </div>
        `;
        channelItem.addEventListener('click', () => playChannel(channel));
        channelList.appendChild(channelItem);
      });
    };

    function playChannel(channel) {
      if (!tvPlayer) return;
      
      const existingWarnings = document.querySelectorAll('.warning-message');
      existingWarnings.forEach(warning => warning.remove());

      document.getElementById('currentChannel').textContent = channel.name;

      if (channel.type === 'rtmp/mp4') {
        const warning = document.createElement('div');
        warning.className = 'warning-message';
        warning.innerHTML = '<i class="fas fa-exclamation-triangle"></i> RTMP格式依赖Flash播放器，现代浏览器已不再支持Flash。建议使用HLS或MP4格式。';
        const playerContainer = document.querySelector('.tv-player-container');
        if (!playerContainer.querySelector('.warning-message')) {
          playerContainer.appendChild(warning);
        }
      }

      tvPlayer.src({ src: channel.url, type: channel.type });
      tvPlayer.play();
    }

    function setupCategoryFilters() {
      const categories = document.querySelectorAll('.tv-category');
      categories.forEach(cat => {
        cat.addEventListener('click', function() {
          categories.forEach(c => c.classList.remove('active'));
          this.classList.add('active');

          const category = this.dataset.category;
          let filteredChannels = tvChannels;

          if (category !== 'all') {
            filteredChannels = tvChannels.filter(ch => ch.category === category);
          }

          window.renderChannelList(filteredChannels);
        });
      });
    }

    window.searchChannels = () => {
      const searchTerm = document.getElementById('tvSearch').value.toLowerCase();
      if (!searchTerm) {
        window.renderChannelList(tvChannels);
        return;
      }

      const filteredChannels = tvChannels.filter(channel =>
        channel.name.toLowerCase().includes(searchTerm) ||
        channel.category.toLowerCase().includes(searchTerm)
      );

      window.renderChannelList(filteredChannels);
    };

    window.toggleFullscreen = () => {
      if (!tvPlayer) return;
      if (tvPlayer.isFullscreen()) {
        tvPlayer.exitFullscreen();
      } else {
        tvPlayer.requestFullscreen();
      }
    };

    window.toggleMute = () => {
      if (!tvPlayer) return;
      tvPlayer.muted(!tvPlayer.muted());
      const muteBtn = document.querySelector('.tv-controls button:last-child');
      muteBtn.innerHTML = tvPlayer.muted() ?
        '<i class="fas fa-volume-mute"></i>' :
        '<i class="fas fa-volume-up"></i>';
    };
  }
};

// 导出清理函数
export function cleanupTV() {
  if (tvPlayer) {
    tvPlayer.dispose();
    tvPlayer = null;
  }
}
