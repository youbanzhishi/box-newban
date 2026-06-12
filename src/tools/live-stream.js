// 在线直播工具
export default {
  id: 'liveStream',
  title: '在线直播',
  render() {
    return `
      <div class="form-group">
        <label for="streamUrl">直播URL</label>
        <input type="url" id="streamUrl" placeholder="输入直播流地址 (m3u8格式)" class="form-control">
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.playStream()">播放直播</button>
      </div>
      <div class="video-container" id="videoContainer">
        <div class="video-placeholder">请输入直播URL并点击播放</div>
      </div>
    `;
  },
  init() {
    window.playStream = () => {
      const streamUrl = document.getElementById('streamUrl').value;
      if (!streamUrl) {
        alert('请输入直播URL');
        return;
      }

      const videoContainer = document.getElementById('videoContainer');
      videoContainer.innerHTML = `
        <div class="streamContainer">
          <video id="liveVideo" class="video-player" controls autoplay>
            <source src="${streamUrl}" type="application/x-mpegURL">
            您的浏览器不支持视频播放
          </video>
        </div>
      `;
    };
  }
};
