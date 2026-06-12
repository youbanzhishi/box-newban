// 图片尺寸调整工具
export default {
  id: 'imageResize',
  title: '图片尺寸调整',
  render() {
    return `
      <div class="form-group">
        <label for="resizeImageUpload">上传图片</label>
        <input type="file" id="resizeImageUpload" accept="image/*">
      </div>
      <div class="form-group">
        <label for="width">宽度 (像素)</label>
        <input type="number" id="width" placeholder="输入宽度">
      </div>
      <div class="form-group">
        <label for="height">高度 (像素)</label>
        <input type="number" id="height" placeholder="输入高度">
      </div>
      <div class="controls-row">
        <label>
          <input type="checkbox" id="maintainAspect" checked> 保持宽高比
        </label>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.downloadResizedImage()">下载图片</button>
      </div>
      <div class="loading" id="resizeLoading" style="display: none;">
        <div class="spinner"></div>
        <p>正在处理图片...</p>
      </div>
      <div id="resizePreview" class="preview-container" style="display: none;">
        <div class="preview-box">
          <div class="preview-title">原始图片</div>
          <img id="originalPreview" class="preview-image" src="" alt="原始图片">
        </div>
        <div class="preview-box">
          <div class="preview-title">调整后图片</div>
          <canvas id="resizedCanvas" class="preview-image"></canvas>
          <a id="downloadResized" class="download-btn" href="#" download="resized_image.png" style="display: none;">下载图片</a>
        </div>
      </div>
    `;
  },
  init() {
    let currentImage = null;

    document.getElementById('resizeImageUpload')?.addEventListener('change', function(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.src = e.target.result;

        img.onload = function() {
          currentImage = img;
          document.getElementById('resizePreview').style.display = 'flex';
          document.getElementById('originalPreview').src = e.target.result;
          document.getElementById('width').value = img.width;
          document.getElementById('height').value = img.height;
          updateResizePreview();
        };
      };
      reader.readAsDataURL(file);
    });

    ['width', 'height', 'maintainAspect'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateResizePreview);
      document.getElementById(id)?.addEventListener('change', updateResizePreview);
    });

    function updateResizePreview() {
      if (!currentImage) return;

      const canvas = document.getElementById('resizedCanvas');
      const ctx = canvas.getContext('2d');
      const widthInput = document.getElementById('width');
      const heightInput = document.getElementById('height');
      const maintainAspect = document.getElementById('maintainAspect').checked;

      let newWidth = parseInt(widthInput.value) || currentImage.width;
      let newHeight = parseInt(heightInput.value) || currentImage.height;

      if (maintainAspect) {
        if (widthInput.value && !heightInput.value) {
          newHeight = (currentImage.height * newWidth) / currentImage.width;
          heightInput.value = Math.round(newHeight);
        } else if (!widthInput.value && heightInput.value) {
          newWidth = (currentImage.width * newHeight) / currentImage.height;
          widthInput.value = Math.round(newWidth);
        } else if (widthInput.value && heightInput.value) {
          const ratio = currentImage.width / currentImage.height;
          const newRatio = newWidth / newHeight;
          if (newRatio > ratio) {
            newHeight = newWidth / ratio;
            heightInput.value = Math.round(newHeight);
          } else {
            newWidth = newHeight * ratio;
            widthInput.value = Math.round(newWidth);
          }
        }
      }

      canvas.width = newWidth;
      canvas.height = newHeight;
      ctx.drawImage(currentImage, 0, 0, newWidth, newHeight);
      document.getElementById('downloadResized').style.display = 'inline-block';
    }

    window.downloadResizedImage = () => {
      const canvas = document.getElementById('resizedCanvas');
      if (!canvas || canvas.width === 0) {
        alert('请先上传图片并调整尺寸');
        return;
      }
      const downloadLink = document.getElementById('downloadResized');
      downloadLink.href = canvas.toDataURL('image/png');
      downloadLink.download = `resized_${canvas.width}x${canvas.height}.png`;
      downloadLink.click();
    };
  }
};
