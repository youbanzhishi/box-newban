// m3u8视频下载工具 - 支持直播录制和VOD下载
let hlsPlayer = null;
let isRecording = false;
let recordStartTime = 0;
let recordTimer = null;
let recordedChunks = [];
let mediaRecorder = null;
let vodFragments = [];
let vodTotalFrags = 0;
let vodLoadedFrags = 0;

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
        <label for="downloadMode">下载模式</label>
        <select id="downloadMode" onchange="window.toggleDownloadMode()">
          <option value="vod">点播模式(VOD)</option>
          <option value="live">直播模式(Live)</option>
        </select>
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
        <button class="btn btn-primary" onclick="window.downloadM3u8Video()" id="downloadBtn" style="display: none;">开始下载</button>
        <button class="btn btn-danger" onclick="window.toggleRecording()" id="recordBtn" style="display: none;">开始录制</button>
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
        <div id="recordStatus" style="margin-top: 10px; display: none;">
          <span class="record-indicator"></span>
          <span id="recordTime">00:00:00</span> | 
          <span id="recordChunks">0</span> 个分片
        </div>
      </div>
      <div id="downloadProgress" class="progress-container" style="display: none;">
        <div class="progress-bar" id="progressBar"></div>
        <div id="progressText" style="text-align: center; margin-top: 5px;"></div>
      </div>
      <div id="downloadLog" class="log-container" style="display: none; max-height: 150px; overflow-y: auto;"></div>
    `;
  },
  init() {
    setTimeout(() => {
      document.querySelectorAll('.lazy-load').forEach(el => el.classList.add('loaded'));
    }, 300);

    window.toggleDownloadMode = () => {
      const mode = document.getElementById('downloadMode').value;
      const recordBtn = document.getElementById('recordBtn');
      const downloadBtn = document.getElementById('downloadBtn');
      if (mode === 'live') {
        recordBtn.style.display = 'inline-block';
        downloadBtn.textContent = '下载';
      } else {
        recordBtn.style.display = 'none';
        downloadBtn.textContent = '开始下载';
      }
    };

    window.loadM3u8Video = () => {
      const m3u8Url = document.getElementById('m3u8Url').value;
      if (!m3u8Url) { alert('请输入m3u8视频URL'); return; }

      document.getElementById('m3u8Loading').style.display = 'block';
      document.getElementById('videoContainer').style.display = 'none';
      document.getElementById('downloadBtn').style.display = 'none';
      document.getElementById('recordBtn').style.display = 'none';
      
      const video = document.getElementById('m3u8Video');
      const mode = document.getElementById('downloadMode').value;

      if (Hls.isSupported()) {
        const hls = new Hls({ maxBufferLength: 30, enableWorker: true, lowLatencyMode: mode === 'live' });
        hls.loadSource(m3u8Url);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          document.getElementById('m3u8Loading').style.display = 'none';
          document.getElementById('videoContainer').style.display = 'block';
          document.getElementById('downloadBtn').style.display = 'inline-block';
          if (mode === 'live') document.getElementById('recordBtn').style.display = 'inline-block';

          const levels = hls.levels;
          let infoHtml = '<p>视频信息:</p><ul>';
          infoHtml += `<li>持续时间: ${Math.round(hls.media.duration)}秒</li>`;
          infoHtml += `<li>可用质量: ${levels?.length || 0}种</li>`;
          levels?.forEach((level, index) => {
            infoHtml += `<li>质量 ${index}: ${level.height}p</li>`;
          });
          infoHtml += '</ul>';
          document.getElementById('videoInfo').innerHTML = infoHtml;
          video.play().catch(e => console.log('自动播放被阻止', e));
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error('HLS错误:', data);
          document.getElementById('m3u8Loading').style.display = 'none';
          if (data.fatal) alert('无法加载视频，请检查URL');
        });

        hlsPlayer = hls;
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = m3u8Url;
        document.getElementById('m3u8Loading').style.display = 'none';
        document.getElementById('videoContainer').style.display = 'block';
        document.getElementById('downloadBtn').style.display = 'inline-block';
        if (mode === 'live') document.getElementById('recordBtn').style.display = 'inline-block';

        video.addEventListener('loadedmetadata', () => {
          document.getElementById('videoInfo').innerHTML = `<p>视频信息:</p><ul><li>持续时间: ${Math.round(video.duration)}秒</li><li>分辨率: ${video.videoWidth}x${video.videoHeight}</li></ul>`;
        });
      } else {
        document.getElementById('m3u8Loading').style.display = 'none';
        alert('您的浏览器不支持HLS视频播放');
      }
    };

    window.toggleRecording = () => {
      const video = document.getElementById('m3u8Video');
      const recordBtn = document.getElementById('recordBtn');
      const recordStatus = document.getElementById('recordStatus');

      if (!isRecording) {
        // 开始录制
        recordedChunks = [];
        isRecording = true;
        recordStartTime = Date.now();
        recordBtn.textContent = '停止录制';
        recordBtn.classList.remove('btn-danger');
        recordBtn.classList.add('btn-warning');
        recordStatus.style.display = 'block';

        // 使用MediaRecorder录制video
        const stream = video.captureStream();
        const options = { mimeType: 'video/webm;codecs=vp9' };
        if (!MediaRecorder.isTypeSupported(options.mimeType)) options.mimeType = 'video/webm';
        
        mediaRecorder = new MediaRecorder(stream, options);
        mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
        mediaRecorder.start(1000);

        recordTimer = setInterval(() => {
          const elapsed = Math.floor((Date.now() - recordStartTime) / 1000);
          const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
          const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
          const s = String(elapsed % 60).padStart(2, '0');
          document.getElementById('recordTime').textContent = `${h}:${m}:${s}`;
          document.getElementById('recordChunks').textContent = recordedChunks.length;
        }, 1000);
      } else {
        // 停止录制
        isRecording = false;
        recordBtn.textContent = '开始录制';
        recordBtn.classList.remove('btn-warning');
        recordBtn.classList.add('btn-danger');
        clearInterval(recordTimer);

        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
          mediaRecorder.stop();
        }

        // 等待最后数据
        setTimeout(() => downloadRecording(), 500);
      }
    };

    function downloadRecording() {
      if (recordedChunks.length === 0) { alert('没有录制数据'); return; }
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `recording_${Date.now()}.webm`;
      a.click();
      URL.revokeObjectURL(url);
      log('录制下载完成，共' + recordedChunks.length + '个分片');
    }

    window.downloadM3u8Video = async () => {
      const mode = document.getElementById('downloadMode').value;
      if (mode === 'live') {
        alert('直播模式请使用录制功能');
        return;
      }
      await downloadVOD();
    };

    async function downloadVOD() {
      const m3u8Url = document.getElementById('m3u8Url').value;
      if (!m3u8Url) { alert('请先加载视频'); return; }

      document.getElementById('downloadProgress').style.display = 'block';
      document.getElementById('downloadLog').style.display = 'block';
      const progressBar = document.getElementById('progressBar');
      const progressText = document.getElementById('progressText');
      const logEl = document.getElementById('downloadLog');
      
      progressBar.style.width = '0%';
      logEl.innerHTML = '';
      log('开始解析m3u8...');

      try {
        // 获取m3u8内容
        const response = await fetch(m3u8Url);
        const m3u8Content = await response.text();
        const baseUrl = m3u8Url.substring(0, m3u8Url.lastIndexOf('/') + 1);
        
        // 解析分片
        const lines = m3u8Content.split('\n');
        const segments = [];
        let totalDuration = 0;
        
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          if (line && !line.startsWith('#')) {
            const url = line.startsWith('http') ? line : baseUrl + line;
            segments.push(url);
          } else if (line.startsWith('#EXTINF:')) {
            const duration = parseFloat(line.split(':')[1]);
            totalDuration += duration;
          }
        }

        vodTotalFrags = segments.length;
        vodLoadedFrags = 0;
        const blobs = [];

        log(`共${vodTotalFrags}个分片，开始下载...`);

        for (let i = 0; i < segments.length; i++) {
          try {
            const resp = await fetch(segments[i]);
            const blob = await resp.blob();
            blobs.push(blob);
            vodLoadedFrags++;
            const pct = Math.round((vodLoadedFrags / vodTotalFrags) * 100);
            progressBar.style.width = pct + '%';
            progressText.textContent = `${vodLoadedFrags}/${vodTotalFrags} (${pct}%)`;
            log(`下载分片 ${i + 1}/${vodTotalFrags}`);
          } catch (e) {
            log(`分片${i + 1}下载失败: ${e.message}`);
          }
        }

        if (blobs.length > 0) {
          log('正在合并分片...');
          const mergedBlob = new Blob(blobs, { type: 'video/mp2t' });
          const url = URL.createObjectURL(mergedBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `video_${Date.now()}.mp4`;
          a.click();
          URL.revokeObjectURL(url);
          log('下载完成!');
        } else {
          log('下载失败，没有成功获取任何分片');
        }
      } catch (e) {
        log('下载出错: ' + e.message);
      }
    }

    function log(msg) {
      const logEl = document.getElementById('downloadLog');
      if (logEl) {
        logEl.innerHTML += `<div>${new Date().toLocaleTimeString()}: ${msg}</div>`;
        logEl.scrollTop = logEl.scrollHeight;
      }
    }

    window.cleanupM3u8 = () => {
      if (hlsPlayer) { hlsPlayer.destroy(); hlsPlayer = null; }
      if (isRecording) { 
        isRecording = false; 
        clearInterval(recordTimer); 
        if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
      }
      recordedChunks = [];
    };
  }
};

export function cleanupM3u8() {
  if (typeof window !== 'undefined' && window.cleanupM3u8) {
    window.cleanupM3u8();
  }
}
