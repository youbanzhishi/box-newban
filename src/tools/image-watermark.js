// 图片水印工具
export default {
  id: 'watermark',
  title: '图片添加水印',
  render() {
    return `
      <div class="form-group">
        <label for="watermarkImageUpload">上传图片</label>
        <input type="file" id="watermarkImageUpload" accept="image/*">
      </div>
      <div class="form-group">
        <label for="watermarkText">水印文字</label>
        <input type="text" id="watermarkText" placeholder="输入水印文字" value="Watermark">
      </div>
      <div class="controls-row">
        <div class="control-group">
          <label for="watermarkColor">水印颜色</label>
          <input type="color" id="watermarkColor" value="#ffffff">
        </div>
        <div class="control-group">
          <label for="watermarkOpacity">不透明度</label>
          <div class="slider-container">
            <input type="range" id="watermarkOpacity" min="1" max="10" value="5">
            <span class="slider-value" id="opacityValue">5</span>
          </div>
        </div>
      </div>
      <div class="controls-row">
        <div class="control-group">
          <label for="watermarkFontSize">字体大小</label>
          <div class="slider-container">
            <input type="range" id="watermarkFontSize" min="10" max="100" value="30">
            <span class="slider-value" id="fontSizeValue">30</span>
          </div>
        </div>
        <div class="control-group">
          <label for="watermarkRotation">旋转角度</label>
          <div class="slider-container">
            <input type="range" id="watermarkRotation" min="-45" max="45" value="0">
            <span class="slider-value" id="rotationValue">0°</span>
          </div>
        </div>
      </div>
      <div class="form-group">
        <label for="watermarkPosition">水印位置</label>
        <select id="watermarkPosition">
          <option value="center">居中</option>
          <option value="top-left">左上角</option>
          <option value="top-right">右上角</option>
          <option value="bottom-left">左下角</option>
          <option value="bottom-right">右下角</option>
          <option value="diagonal">对角线</option>
          <option value="tiled">平铺</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.downloadWatermarkedImage()">下载图片</button>
      </div>
      <div class="loading" id="watermarkLoading" style="display: none;">
        <div class="spinner"></div>
        <p>正在添加水印...</p>
      </div>
      <div id="watermarkPreview" class="preview-container" style="display: none;">
        <div class="preview-box">
          <div class="preview-title">原始图片</div>
          <img id="originalWatermarkPreview" class="preview-image" src="" alt="原始图片">
        </div>
        <div class="preview-box">
          <div class="preview-title">水印图片</div>
          <canvas id="watermarkCanvas" class="preview-image"></canvas>
          <a id="downloadWatermarked" class="download-btn" href="#" download="watermarked_image.png" style="display: none;">下载图片</a>
        </div>
      </div>
    `;
  },
  init() {
    let watermarkImage = null;
    let watermarkCanvas = null;
    let watermarkCtx = null;

    document.getElementById('watermarkImageUpload')?.addEventListener('change', function(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(e) {
        watermarkImage = new Image();
        watermarkImage.src = e.target.result;

        watermarkImage.onload = function() {
          watermarkCanvas = document.getElementById('watermarkCanvas');
          watermarkCanvas.width = watermarkImage.width;
          watermarkCanvas.height = watermarkImage.height;
          watermarkCtx = watermarkCanvas.getContext('2d');

          document.getElementById('watermarkPreview').style.display = 'flex';
          document.getElementById('originalWatermarkPreview').src = e.target.result;
          updateWatermarkPreview();
        };
      };
      reader.readAsDataURL(file);
    });

    ['watermarkText', 'watermarkColor', 'watermarkOpacity', 'watermarkFontSize', 'watermarkRotation', 'watermarkPosition'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateWatermarkPreview);
      document.getElementById(id)?.addEventListener('change', updateWatermarkPreview);
    });

    function hexToRgb(hex) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `${r}, ${g}, ${b}`;
    }

    function updateWatermarkPreview() {
      if (!watermarkImage || !watermarkCanvas || !watermarkCtx) return;

      document.getElementById('opacityValue').textContent = document.getElementById('watermarkOpacity').value;
      document.getElementById('fontSizeValue').textContent = document.getElementById('watermarkFontSize').value;
      document.getElementById('rotationValue').textContent = document.getElementById('watermarkRotation').value + '°';

      watermarkCtx.clearRect(0, 0, watermarkCanvas.width, watermarkCanvas.height);
      watermarkCtx.drawImage(watermarkImage, 0, 0);

      const watermarkText = document.getElementById('watermarkText').value;
      const color = document.getElementById('watermarkColor').value;
      const opacity = document.getElementById('watermarkOpacity').value / 10;
      const fontSize = parseInt(document.getElementById('watermarkFontSize').value);
      const rotation = parseInt(document.getElementById('watermarkRotation').value);
      const position = document.getElementById('watermarkPosition').value;

      watermarkCtx.font = `bold ${fontSize}px Arial`;
      watermarkCtx.fillStyle = `rgba(${hexToRgb(color)}, ${opacity})`;
      watermarkCtx.textAlign = 'center';
      watermarkCtx.textBaseline = 'middle';

      if (watermarkText) {
        if (position === 'tiled') {
          addTiledWatermark(watermarkText, rotation, opacity);
        } else if (position === 'diagonal') {
          addDiagonalWatermark(watermarkText, rotation, opacity);
        } else {
          addSingleWatermark(watermarkText, position, rotation, opacity);
        }
      }
    }

    function addSingleWatermark(text, position, rotation, opacity) {
      let x, y;
      switch (position) {
        case 'top-left': x = watermarkCanvas.width * 0.2; y = watermarkCanvas.height * 0.2; break;
        case 'top-right': x = watermarkCanvas.width * 0.8; y = watermarkCanvas.height * 0.2; break;
        case 'bottom-left': x = watermarkCanvas.width * 0.2; y = watermarkCanvas.height * 0.8; break;
        case 'bottom-right': x = watermarkCanvas.width * 0.8; y = watermarkCanvas.height * 0.8; break;
        default: x = watermarkCanvas.width / 2; y = watermarkCanvas.height / 2;
      }
      watermarkCtx.save();
      watermarkCtx.translate(x, y);
      watermarkCtx.rotate(rotation * Math.PI / 180);
      watermarkCtx.fillText(text, 0, 0);
      watermarkCtx.restore();
    }

    function addTiledWatermark(text, rotation, opacity) {
      const fontSize = parseInt(document.getElementById('watermarkFontSize').value);
      const textWidth = watermarkCtx.measureText(text).width;
      const spacingX = textWidth * 1.5;
      const spacingY = fontSize * 2;

      for (let y = 0; y < watermarkCanvas.height; y += spacingY) {
        for (let x = 0; x < watermarkCanvas.width; x += spacingX) {
          watermarkCtx.save();
          watermarkCtx.translate(x, y);
          watermarkCtx.rotate(rotation * Math.PI / 180);
          watermarkCtx.fillText(text, 0, 0);
          watermarkCtx.restore();
        }
      }
    }

    function addDiagonalWatermark(text, rotation, opacity) {
      const textWidth = watermarkCtx.measureText(text).width;
      const spacing = textWidth * 1.5;

      for (let i = -watermarkCanvas.width; i < watermarkCanvas.width * 2; i += spacing) {
        watermarkCtx.save();
        watermarkCtx.translate(i, i);
        watermarkCtx.rotate(rotation * Math.PI / 180);
        watermarkCtx.fillText(text, 0, 0);
        watermarkCtx.restore();
      }
    }

    window.downloadWatermarkedImage = () => {
      if (!watermarkCanvas) {
        alert('请先上传图片并添加水印');
        return;
      }
      const watermarkText = document.getElementById('watermarkText').value;
      if (!watermarkText) {
        alert('请输入水印文字');
        return;
      }
      const downloadLink = document.getElementById('downloadWatermarked');
      downloadLink.href = watermarkCanvas.toDataURL('image/png');
      downloadLink.download = `watermarked_${watermarkText}.png`;
      downloadLink.style.display = 'inline-block';
      downloadLink.click();
    };
  }
};
