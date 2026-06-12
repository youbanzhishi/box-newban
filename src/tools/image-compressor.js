// 图片压缩工具
export default {
  id: 'imageCompressor',
  title: '图片无损压缩',
  render() {
    return `
      <div class="form-group">
        <label for="compressImage">上传图片</label>
        <input type="file" id="compressImage" accept="image/*">
      </div>
      <div class="form-group">
        <label for="qualityLevel">压缩质量</label>
        <select id="qualityLevel">
          <option value="0.5">低 (50%)</option>
          <option value="0.7">中 (70%)</option>
          <option value="0.9" selected>高 (90%)</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.compressImage()">压缩图片</button>
      </div>
      <div class="preview-container" id="compressionResult" style="display: none;">
        <div class="preview-box">
          <div class="preview-title">原始图片</div>
          <img id="originalPreview" class="preview-image" src="" alt="原始图片">
          <div id="originalSize" style="margin-top: 10px;"></div>
        </div>
        <div class="preview-box">
          <div class="preview-title">压缩后图片</div>
          <img id="compressedPreview" class="preview-image" src="" alt="压缩后图片">
          <div id="compressedSize" style="margin-top: 10px;"></div>
        </div>
      </div>
      <div style="text-align: center; margin-top: 15px; display: none;" id="compressionActions">
        <a id="downloadCompressed" class="download-btn" href="#" download="compressed_image.jpg">下载压缩图片</a>
      </div>
    `;
  },
  init() {
    window.compressImage = () => {
      const fileInput = document.getElementById('compressImage');
      const quality = parseFloat(document.getElementById('qualityLevel').value);

      if (!fileInput.files || fileInput.files.length === 0) {
        alert('请上传图片');
        return;
      }

      const file = fileInput.files[0];
      const reader = new FileReader();

      reader.onload = function(e) {
        const img = new Image();
        img.src = e.target.result;

        img.onload = function() {
          document.getElementById('originalPreview').src = img.src;
          document.getElementById('originalSize').textContent = `尺寸: ${img.width}x${img.height} | 大小: ${formatFileSize(file.size)}`;

          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          document.getElementById('compressedPreview').src = compressedDataUrl;

          const compressedSize = Math.round((compressedDataUrl.length - 'data:image/jpeg;base64,'.length) * 3 / 4);
          document.getElementById('compressedSize').textContent = `尺寸: ${img.width}x${img.height} | 大小: ${formatFileSize(compressedSize)}`;
          document.getElementById('compressedPreview').dataset.url = compressedDataUrl;

          document.getElementById('compressionResult').style.display = 'flex';
          document.getElementById('compressionActions').style.display = 'block';
        };
      };

      reader.readAsDataURL(file);
    };

    function formatFileSize(bytes) {
      if (bytes < 1024) return bytes + ' bytes';
      else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
      else return (bytes / 1048576).toFixed(2) + ' MB';
    }

    // 下载功能通过HTML onclick调用
    document.getElementById('downloadCompressed')?.addEventListener('click', function(e) {
      const dataUrl = document.getElementById('compressedPreview')?.dataset?.url;
      if (!dataUrl) {
        e.preventDefault();
        alert('请先生成压缩图片');
        return;
      }
      this.href = dataUrl;
    });
  }
};
