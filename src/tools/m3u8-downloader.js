// m3u8视频下载工具
let hlsPlayer = null;

export default {
  id: 'm3u8Downloader',
  title: 'm3u8视频下载器',
  render() {
    return `
      <div class="form-group">
        <label for="m3u8Url">m3u8视频URL</label>
        <input type="url" id="m3u8Url" placeholder="输入m3u8视频地址" class="lazy-load">
      </div>
      <div class="form-group">
        <label for="videoQuality">视频质量</label>
        <select id="videoQuality">
          <option value="auto">自动选择</option>
          <option value="highest">最高质量</option>
          <option value="lowest">最低质量</option>
          <option value="720p">720p</option>
          <option value="480p">480p</option>
          <option value="360p">360p</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.loadM3u8Video()">加载视频</button>
        <button class="btn btn-primary" onclick="window.downloadM3u8Video()" id="downloadBtn" style="display: none;">下载视频</button>
      </div>
      <div class="loading" id="m3u8Loading" style="display: none;">
        <div class="spinner"></div>
        <p>正在加载视频...</p>
      </div>
      <div id="videoContainer" style="display: none;">
        <h3>视频预览</h3>
        <video id="m3u8Video" class="video-js vjs-default-skin" controls preload="auto" width="100%" height="300">
          <p class="vjs-no-js">您的浏览器不支持HTML5视频播放器</p>
        </video>
        <div id="videoInfo" style="margin-top: 15px;"></div>
      </div>
      <div id="downloadProgress" class="progress-container" style="display: none;">
        <div class="progress-bar" id="progressBar"></div>
      </div>
      <div id="downloadLog" class="log-container" style="display: none;"></div>
    `;
  },
  init() {
    // 延迟加载视频相关资源
    setTimeout(() => {
      document.querySelectorAll('.lazy-load').forEach(el => el.classList.add('loaded'));
    }, 300);

    window.loadM3u8Video = () => {
      const m3u8Url = document.getElementById('m3u8Url').value;
      if (!m3u8Url) {
        alert('请输入m3u8视频URL');
        return;
      }

      document.getElementById('m3u8Loading').style.display = 'block';
      document.getElementById('videoContainer').style.display = 'none';
      document.getElementById('downloadBtn').style.display = 'none';

      const video = document.getElementById('m3u8Video');

      if (Hls.isSupported()) {
        const hls = new Hls({
          maxBufferLength: 30,
          enableWorker: true,
          lowLatencyMode: true
        });

        hls.loadSource(m3u8Url);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, function() {
          document.getElementById('m3u8Loading').style.display = 'none';
          document.getElementById('videoContainer').style.display = 'block';
          document.getElementById('downloadBtn').style.display = 'inline-block';

          const levels = hls.levels;
          let infoHtml = '<p>视频信息:</p><ul>';
          infoHtml += `<li>持续时间: ${Math.round(hls.media.duration)}秒</li>`;
          if (levels && levels.length > 0) {
            infoHtml += `<li>可用质量: ${levels.length}种</li>`;
            levels.forEach((level, index) => {
              infoHtml += `<li>质量 ${index}: ${level.height}p, ${Math.round(level.bitrate / 1000)}kbps</li>`;
            });
          }
          infoHtml += '</ul>';
          document.getElementById('videoInfo').innerHTML = infoHtml;

          video.play().catch(e => console.log('自动播放被阻止', e));
        });

        hls.on(Hls.Events.ERROR, function(event, data) {
          console.error('HLS错误:', data);
          document.getElementById('m3u8Loading').style.display = 'none';
          if (data.fatal) {
            alert('无法加载视频，请检查URL');
          }
        });

        hlsPlayer = hls;
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = m3u8Url;
        document.getElementById('m3u8Loading').style.display = 'none';
        document.getElementById('videoContainer').style.display = 'block';
        document.getElementById('downloadBtn').style.display = 'inline-block';

        video.addEventListener('loadedmetadata', function() {
          const infoHtml = `<p>视频信息:</p><ul>
            <li>持续时间: ${Math.round(video.duration)}秒</li>
            <li>分辨率: ${video.videoWidth}x${video.videoHeight}</li>
          </ul>`;
          document.getElementById('videoInfo').innerHTML = infoHtml;
        });
      } else {
        document.getElementById('m3u8Loading').style.display = 'none';
        alert('您的浏览器不支持HLS视频播放');
      }
    };

    window.downloadM3u8Video = async () => {
      const m3u8Url = document.getElementById('m3u8Url').value;
      if (!m3u8Url) {
        alert('请先加载视频');
        return;
      }

      document.getElementById('downloadProgress').style.display = 'block';
      const progressBar = document.getElementById('progressBar');
      const downloadLog = document.getElementById('downloadLog');
      progressBar.style.width = '0%';
      downloadLog.style.display = 'block';
      downloadLog.innerHTML = '下载功能演示中...';
      
      alert('视频下载功能需要后端支持，将在后续版本实现');
      downloadLog.innerHTML += '<br>功能开发中...';
    };
  }
};

// 导出清理函数供modal.js使用
export function cleanupM3u8() {
  if (hlsPlayer) {
    hlsPlayer.destroy();
    hlsPlayer = null;
  }
}
