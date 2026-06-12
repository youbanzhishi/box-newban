// 视频转换工具
export default {
  id: 'videoConverter',
  title: '视频格式转换',
  render() {
    return `
      <div class="form-group">
        <label for="videoFile">上传视频文件</label>
        <input type="file" id="videoFile" accept="video/*">
      </div>
      <div class="form-group">
        <label for="outputFormat">输出格式</label>
        <select id="outputFormat">
          <option value="mp4">MP4</option>
          <option value="avi">AVI</option>
          <option value="mov">MOV</option>
          <option value="gif">GIF</option>
          <option value="webm">WebM</option>
        </select>
      </div>
      <div class="form-group">
        <label for="videoQuality">视频质量</label>
        <select id="videoQuality">
          <option value="high">高质量</option>
          <option value="medium">中等质量</option>
          <option value="low">低质量</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.convertVideo()">转换</button>
      </div>
      <div class="loading" id="videoLoading" style="display: none;">
        <div class="spinner"></div>
        <p>正在转换视频...</p>
      </div>
      <div id="videoResult" class="result-container" style="display: none;">
        <h3>转换结果</h3>
        <video id="convertedVideo" controls style="max-width: 100%;"></video>
        <a id="downloadVideo" class="download-btn" href="#" download="converted_video.mp4">下载视频</a>
      </div>
    `;
  },
  init() {
    window.convertVideo = () => {
      alert('视频转换功能需要后端支持，将在后续版本实现');
    };

    // 暴露全局函数供index.html调用
    window.convertVideo2 = () => {
      alert('视频转换功能需要后端支持，将在后续版本实现');
    };
  }
};
