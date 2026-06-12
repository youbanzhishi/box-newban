// 图片压缩工具 - 支持批量处理和格式选择
let compressBatch = [];

export default {
  id: 'imageCompressor',
  title: '图片无损压缩',
  render() {
    return `
      <div class="form-group">
        <label for="compressMode">处理模式</label>
        <select id="compressMode" onchange="window.toggleCompressMode()">
          <option value="single">单张处理</option>
          <option value="batch">批量处理</option>
        </select>
      </div>
      <div class="form-group">
        <label for="compressImage">上传图片 <span id="uploadHint"></span></label>
        <input type="file" id="compressImage" accept="image/*" multiple>
      </div>
      <div id="singleCompressSettings">
        <div class="form-group">
          <label for="qualityLevel">压缩质量</label>
          <select id="qualityLevel">
            <option value="0.3">较低 (30%)</option>
            <option value="0.5">低 (50%)</option>
            <option value="0.7">中 (70%)</option>
            <option value="0.85">高 (85%)</option>
            <option value="0.9" selected>最高 (90%)</option>
          </select>
        </div>
        <div class="form-group">
          <label for="outputFormat">输出格式</label>
          <select id="outputFormat">
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP</option>
          </select>
        </div>
      </div>
      <div id="batchCompressSettings" style="display: none;">
        <div class="form-group">
          <label for="batchQuality">批量压缩质量</label>
          <select id="batchQuality">
            <option value="0.3">较低 (30%)</option>
            <option value="0.5">低 (50%)</option>
            <option value="0.7" selected>中 (70%)</option>
            <option value="0.85">高 (85%)</option>
            <option value="0.9">最高 (90%)</option>
          </select>
        </div>
        <div class="form-group">
          <label for="batchFormat">批量输出格式</label>
          <select id="batchFormat">
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP</option>
          </select>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" onclick="window.compressAllBatch()">压缩全部</button>
          <button class="btn btn-secondary" onclick="window.downloadAllCompressed()">打包下载全部</button>
        </div>
      </div>
      <div class="form-actions" id="singleActions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.compressImage()">压缩图片</button>
      </div>
      <div class="loading" id="compressLoading" style="display: none;">
        <div class="spinner"></div>
        <p>正在处理图片...</p>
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
          <div id="compressionRatio" style="margin-top: 5px; font-weight: bold;"></div>
        </div>
      </div>
      <div style="text-align: center; margin-top: 15px; display: none;" id="compressionActions">
        <a id="downloadCompressed" class="download-btn" href="#" download="compressed_image.jpg">下载压缩图片</a>
      </div>
      <div id="batchResults" class="preview-container" style="display: none; flex-wrap: wrap;"></div>
    `;
  },
  init() {
    window.toggleCompressMode = () => {
      const mode = document.getElementById('compressMode').value;
      const singleSettings = document.getElementById('singleCompressSettings');
      const batchSettings = document.getElementById('batchCompressSettings');
      const singleActions = document.getElementById('singleActions');
      const uploadHint = document.getElementById('uploadHint');
      const compressionResult = document.getElementById('compressionResult');
      const compressionActions = document.getElementById('compressionActions');
      const batchResults = document.getElementById('batchResults');

      if (mode === 'batch') {
        singleSettings.style.display = 'none';
        batchSettings.style.display = 'block';
        singleActions.style.display = 'none';
        compressionResult.style.display = 'none';
        compressionActions.style.display = 'none';
        uploadHint.textContent = '(支持多选)';
      } else {
        singleSettings.style.display = 'block';
        batchSettings.style.display = 'none';
        singleActions.style.display = 'flex';
        batchResults.style.display = 'none';
        uploadHint.textContent = '';
      }
    };

    document.getElementById('compressImage')?.addEventListener('change', function(event) {
      const files = Array.from(event.target.files);
      if (!files.length) return;

      const mode = document.getElementById('compressMode').value;
      if (mode === 'batch') {
        handleBatchUpload(files);
      } else {
        handleSingleUpload(event);
      }
    });

    function handleSingleUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      document.getElementById('originalPreview').src = URL.createObjectURL(file);
      document.getElementById('originalSize').textContent = `尺寸: 加载中... | 大小: ${formatFileSize(file.size)}`;
      document.getElementById('compressionResult').style.display = 'flex';
      
      const img = new Image();
      img.onload = () => {
        document.getElementById('originalSize').textContent = `尺寸: ${img.width}×${img.height} | 大小: ${formatFileSize(file.size)}`;
      };
      img.src = URL.createObjectURL(file);
    }

    async function handleBatchUpload(files) {
      document.getElementById('compressLoading').style.display = 'block';
      compressBatch = [];

      for (const file of files) {
        const img = await loadImage(file);
        const size = file.size;
        compressBatch.push({ file, img, originalSize: size, compressed: false });
      }

      document.getElementById('compressLoading').style.display = 'none';
      renderBatchResults();
      document.getElementById('batchResults').style.display = 'flex';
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

    function renderBatchResults() {
      const container = document.getElementById('batchResults');
      container.innerHTML = '';

      compressBatch.forEach((item, index) => {
        const ratio = item.compressed && item.compressedSize 
          ? Math.round((1 - item.compressedSize / item.originalSize) * 100) 
          : 0;
        
        const div = document.createElement('div');
        div.className = 'preview-box';
        div.style.cssText = 'min-width: 180px; margin: 5px;';
        div.innerHTML = `
          <div class="preview-title" style="word-break: break-all;">${item.file.name}</div>
          <img id="batchImg_${index}" class="preview-image" src="${item.img.src}" style="max-height: 120px;">
          <div style="font-size: 11px; padding: 5px;">
            <div>原始: ${formatFileSize(item.originalSize)}</div>
            <div id="batchCompressed_${index}">压缩: -</div>
            <div id="batchRatio_${index}" style="font-weight: bold; color: ${ratio > 0 ? 'green' : 'inherit'};">
              ${ratio > 0 ? `节省 ${ratio}%` : ''}
            </div>
          </div>
        `;
        container.appendChild(div);
      });
    }

    window.compressAllBatch = () => {
      const quality = parseFloat(document.getElementById('batchQuality').value);
      const format = document.getElementById('batchFormat').value;

      compressBatch.forEach((item, index) => {
        const canvas = document.createElement('canvas');
        canvas.width = item.img.width;
        canvas.height = item.img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(item.img, 0, 0);

        const mimeType = format === 'image/webp' && !isWebPSupported() ? 'image/jpeg' : format;
        const dataUrl = canvas.toDataURL(mimeType, quality);
        const compressedSize = Math.round((dataUrl.length - 'data:,. '.length) * 3 / 4);

        item.compressed = true;
        item.compressedSize = compressedSize;
        item.compressedUrl = dataUrl;
        item.mimeType = mimeType;

        document.getElementById(`batchImg_${index}`).src = dataUrl;
        document.getElementById(`batchCompressed_${index}`).textContent = `压缩: ${formatFileSize(compressedSize)}`;
        
        const ratio = Math.round((1 - compressedSize / item.originalSize) * 100);
        const ratioEl = document.getElementById(`batchRatio_${index}`);
        ratioEl.textContent = ratio > 0 ? `节省 ${ratio}%` : (ratio < 0 ? `增大 ${Math.abs(ratio)}%` : '大小相同');
        ratioEl.style.color = ratio > 0 ? 'green' : (ratio < 0 ? 'red' : 'inherit');
      });
    };

    function isWebPSupported() {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }

    window.downloadAllCompressed = async () => {
      const hasCompressed = compressBatch.some(item => item.compressed);
      if (!hasCompressed) {
        alert('请先点击"压缩全部"');
        return;
      }

      const zip = new JSZip();
      const folder = zip.folder('compressed_images');
      const extMap = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

      compressBatch.forEach((item, index) => {
        if (item.compressed && item.compressedUrl) {
          const base64 = item.compressedUrl.split(',')[1];
          const ext = extMap[item.mimeType] || 'jpg';
          const ratio = Math.round((1 - item.compressedSize / item.originalSize) * 100);
          const suffix = ratio > 0 ? `_${ratio}pct` : '';
          const fileName = `${item.file.name.replace(/\.[^.]+$/, '')}${suffix}.${ext}`;
          folder.file(fileName, base64, { base64: true });
        }
      });

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `compressed_images_${Date.now()}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    };

    window.compressImage = () => {
      const fileInput = document.getElementById('compressImage');
      const quality = parseFloat(document.getElementById('qualityLevel').value);
      const format = document.getElementById('outputFormat').value;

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
          document.getElementById('originalSize').textContent = `尺寸: ${img.width}×${img.height} | 大小: ${formatFileSize(file.size)}`;

          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          const mimeType = format === 'image/webp' && !isWebPSupported() ? 'image/jpeg' : format;
          const compressedDataUrl = canvas.toDataURL(mimeType, quality);
          document.getElementById('compressedPreview').src = compressedDataUrl;

          const compressedSize = Math.round((compressedDataUrl.length - 'data:,. '.length) * 3 / 4);
          const ratio = Math.round((1 - compressedSize / file.size) * 100);
          
          document.getElementById('compressedSize').textContent = `尺寸: ${img.width}×${img.height} | 大小: ${formatFileSize(compressedSize)}`;
          document.getElementById('compressionRatio').textContent = ratio > 0 ? `节省 ${ratio}%` : (ratio < 0 ? `增大 ${Math.abs(ratio)}%` : '大小相同');
          document.getElementById('compressionRatio').style.color = ratio > 0 ? 'green' : (ratio < 0 ? 'red' : 'inherit');
          document.getElementById('compressedPreview').dataset.url = compressedDataUrl;

          // 更新下载链接
          const ext = mimeType.split('/')[1];
          document.getElementById('downloadCompressed').download = `compressed.${ext}`;
          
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
