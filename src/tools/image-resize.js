// 图片尺寸调整工具 - 支持批量处理
let batchImages = [];
let batchResults = [];

export default {
  id: 'imageResize',
  title: '图片尺寸调整',
  render() {
    return `
      <div class="form-group">
        <label for="resizeMode">处理模式</label>
        <select id="resizeMode" onchange="window.toggleResizeMode()">
          <option value="single">单张处理</option>
          <option value="batch">批量处理</option>
        </select>
      </div>
      <div class="form-group">
        <label for="resizeImageUpload">上传图片 <span id="uploadHint">(支持多选)</span></label>
        <input type="file" id="resizeImageUpload" accept="image/*" multiple>
      </div>
      <div id="batchSettings" style="display: none;">
        <div class="form-group">
          <label>批量设置尺寸</label>
          <div class="controls-row">
            <input type="number" id="batchWidth" placeholder="宽度" style="width: 45%;">
            <span style="padding: 0 5px;">×</span>
            <input type="number" id="batchHeight" placeholder="高度" style="width: 45%;">
          </div>
        </div>
        <div class="controls-row">
          <label>
            <input type="checkbox" id="batchMaintainAspect" checked> 保持宽高比
          </label>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" onclick="window.applyBatchResize()">应用到所有</button>
          <button class="btn btn-secondary" onclick="window.downloadAllResized()">打包下载全部</button>
        </div>
      </div>
      <div id="singleSettings">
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
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.downloadResizedImage()" id="downloadSingleBtn">下载图片</button>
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
      <div id="batchPreview" class="preview-container" style="display: none; flex-wrap: wrap;"></div>
    `;
  },
  init() {
    let currentImage = null;

    window.toggleResizeMode = () => {
      const mode = document.getElementById('resizeMode').value;
      const singleSettings = document.getElementById('singleSettings');
      const batchSettings = document.getElementById('batchSettings');
      const downloadSingleBtn = document.getElementById('downloadSingleBtn');
      const resizePreview = document.getElementById('resizePreview');
      const batchPreview = document.getElementById('batchPreview');
      const uploadHint = document.getElementById('uploadHint');

      if (mode === 'batch') {
        singleSettings.style.display = 'none';
        batchSettings.style.display = 'block';
        downloadSingleBtn.style.display = 'none';
        resizePreview.style.display = 'none';
        uploadHint.textContent = '(支持多选)';
      } else {
        singleSettings.style.display = 'block';
        batchSettings.style.display = 'none';
        downloadSingleBtn.style.display = 'inline-block';
        batchPreview.style.display = 'none';
        uploadHint.textContent = '';
      }
    };

    document.getElementById('resizeImageUpload')?.addEventListener('change', function(event) {
      const files = Array.from(event.target.files);
      if (!files.length) return;

      const mode = document.getElementById('resizeMode').value;

      if (mode === 'batch') {
        handleBatchUpload(files);
      } else {
        handleSingleUpload(event);
      }
    });

    function handleSingleUpload(event) {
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
    }

    async function handleBatchUpload(files) {
      document.getElementById('resizeLoading').style.display = 'block';
      batchImages = [];
      batchResults = [];

      for (const file of files) {
        const img = await loadImage(file);
        batchImages.push({ file, img, originalWidth: img.width, originalHeight: img.height });
      }

      document.getElementById('resizeLoading').style.display = 'none';
      renderBatchPreview();
      document.getElementById('batchPreview').style.display = 'flex';
    }

    function loadImage(file) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function renderBatchPreview() {
      const container = document.getElementById('batchPreview');
      container.innerHTML = '';

      batchImages.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'preview-box';
        div.style.cssText = 'min-width: 200px; margin: 5px;';
        div.innerHTML = `
          <div class="preview-title">${item.file.name}</div>
          <canvas id="batchCanvas_${index}" class="preview-image"></canvas>
          <div style="font-size: 12px; padding: 5px;">
            <div>原始: ${item.originalWidth}×${item.originalHeight}</div>
            <div>调整: <span id="batchSize_${index}">-</span></div>
            <button class="btn btn-secondary" onclick="window.adjustSingleImage(${index})" style="margin-top: 5px; padding: 3px 8px; font-size: 11px;">微调</button>
          </div>
        `;
        container.appendChild(div);

        // 绘制默认缩略图
        const canvas = document.getElementById(`batchCanvas_${index}`);
        drawBatchCanvas(index, canvas, item.originalWidth, item.originalHeight);
      });
    }

    function drawBatchCanvas(index, canvas, w, h) {
      const item = batchImages[index];
      const maxSize = 180;
      const scale = Math.min(maxSize / w, maxSize / h, 1);
      canvas.width = w * scale;
      canvas.height = h * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(item.img, 0, 0, canvas.width, canvas.height);
    }

    window.applyBatchResize = () => {
      const batchWidth = parseInt(document.getElementById('batchWidth').value);
      const batchHeight = parseInt(document.getElementById('batchHeight').value);
      const maintainAspect = document.getElementById('batchMaintainAspect').checked;

      if (!batchWidth && !batchHeight) {
        alert('请输入宽度或高度');
        return;
      }

      batchImages.forEach((item, index) => {
        let newW, newH;
        
        if (maintainAspect) {
          if (batchWidth && !batchHeight) {
            newW = batchWidth;
            newH = Math.round((item.originalHeight * batchWidth) / item.originalWidth);
          } else if (!batchWidth && batchHeight) {
            newH = batchHeight;
            newW = Math.round((item.originalWidth * batchHeight) / item.originalHeight);
          } else {
            const ratio = item.originalWidth / item.originalHeight;
            const targetRatio = batchWidth / batchHeight;
            if (targetRatio > ratio) {
              newH = batchHeight;
              newW = Math.round(ratio * batchHeight);
            } else {
              newW = batchWidth;
              newH = Math.round(batchWidth / ratio);
            }
          }
        } else {
          newW = batchWidth || item.originalWidth;
          newH = batchHeight || item.originalHeight;
        }

        const canvas = document.getElementById(`batchCanvas_${index}`);
        canvas.width = newW;
        canvas.height = newH;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(item.img, 0, 0, newW, newH);
        document.getElementById(`batchSize_${index}`).textContent = `${newW}×${newH}`;
        batchImages[index].newWidth = newW;
        batchImages[index].newHeight = newH;
        batchImages[index].canvas = canvas;
      });
    };

    window.adjustSingleImage = (index) => {
      const item = batchImages[index];
      const newW = prompt('输入新宽度:', item.newWidth || item.originalWidth);
      if (newW === null) return;
      const newH = prompt('输入新高度:', item.newHeight || item.originalHeight);
      if (newH === null) return;

      const canvas = document.getElementById(`batchCanvas_${index}`);
      canvas.width = parseInt(newW);
      canvas.height = parseInt(newH);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(item.img, 0, 0, canvas.width, canvas.height);
      document.getElementById(`batchSize_${index}`).textContent = `${newW}×${newH}`;
      batchImages[index].newWidth = parseInt(newW);
      batchImages[index].newHeight = parseInt(newH);
      batchImages[index].canvas = canvas;
    };

    window.downloadAllResized = async () => {
      const hasResized = batchImages.some(item => item.canvas);
      if (!hasResized) {
        alert('请先点击"应用到所有"或对单张进行微调');
        return;
      }

      const zip = new JSZip();
      const folder = zip.folder('resized_images');

      batchImages.forEach((item, index) => {
        if (item.canvas) {
          const dataUrl = item.canvas.toDataURL('image/png');
          const base64 = dataUrl.split(',')[1];
          const fileName = `resized_${item.newWidth || item.originalWidth}x${item.newHeight || item.originalHeight}_${index + 1}.png`;
          folder.file(fileName, base64, { base64: true });
        }
      });

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `resized_images_${Date.now()}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    };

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
