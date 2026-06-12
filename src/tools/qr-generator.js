// 二维码生成工具
export default {
  id: 'qrGenerator',
  title: '二维码生成',
  render() {
    return `
      <div class="form-group">
        <label for="qrContent">二维码内容</label>
        <input type="text" id="qrContent" placeholder="输入二维码内容（文本、URL等）">
      </div>
      <div class="form-group">
        <label for="qrSize">二维码大小</label>
        <select id="qrSize">
          <option value="128">小 (128x128)</option>
          <option value="256" selected>中 (256x256)</option>
          <option value="512">大 (512x512)</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.generateQRCode()">生成二维码</button>
      </div>
      <div id="qrResult" class="result-container" style="display: none; text-align: center;">
        <div id="qrcode"></div>
        <a id="downloadQR" class="download-btn" href="#" download="qrcode.png">下载二维码</a>
      </div>
    `;
  },
  init() {
    window.generateQRCode = () => {
      const content = document.getElementById('qrContent').value;
      const size = parseInt(document.getElementById('qrSize').value);

      if (!content) {
        alert('请输入二维码内容');
        return;
      }

      const qrContainer = document.getElementById('qrcode');
      qrContainer.innerHTML = '';

      new QRCode(qrContainer, {
        text: content,
        width: size,
        height: size,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });

      document.getElementById('qrResult').style.display = 'block';

      document.getElementById('downloadQR')?.addEventListener('click', function(e) {
        const canvas = document.querySelector('#qrcode canvas');
        if (canvas) {
          this.href = canvas.toDataURL('image/png');
        } else {
          e.preventDefault();
          alert('请先生成二维码');
        }
      });
    };
  }
};
