// 图片转Word工具
export default {
  id: 'imageToWord',
  title: '图片转Word工具',
  render() {
    return `
      <div class="form-group">
        <label for="imageUpload">上传图片</label>
        <input type="file" id="imageUpload" accept="image/*">
      </div>
      <div class="form-group">
        <label for="outputFormat">输出格式</label>
        <select id="outputFormat">
          <option value="docx">DOCX (Word文档)</option>
          <option value="pdf">PDF</option>
          <option value="txt">纯文本</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.processImage()">转换</button>
      </div>
      <div class="loading" id="ocrLoading" style="display: none;">
        <div class="spinner"></div>
        <p>正在识别图片中的文字...</p>
        <div class="progress-container">
          <div class="progress-bar" id="ocrProgress"></div>
        </div>
      </div>
      <div id="imageToWordResult" class="result-container" style="display: none;">
        <h3>转换结果</h3>
        <div id="textPreview" style="margin: 15px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; max-height: 200px; overflow-y: auto;"></div>
        <a id="downloadText" class="download-btn" href="#" download="extracted_text.txt">下载文本</a>
      </div>
    `;
  },
  init() {
    window.processImage = () => {
      const fileInput = document.getElementById('imageUpload');
      if (!fileInput.files || fileInput.files.length === 0) {
        alert('请上传图片');
        return;
      }

      const file = fileInput.files[0];
      const outputFormat = document.getElementById('outputFormat').value;

      document.getElementById('ocrLoading').style.display = 'block';
      document.getElementById('imageToWordResult').style.display = 'none';

      Tesseract.recognize(file, 'chi_sim+eng', {
        logger: progress => {
          if (progress.status === 'recognizing text') {
            const progressBar = document.getElementById('ocrProgress');
            progressBar.style.width = `${Math.round(progress.progress * 100)}%`;
          }
        }
      }).then(({ data: { text } }) => {
        document.getElementById('ocrLoading').style.display = 'none';
        document.getElementById('textPreview').textContent = text;
        document.getElementById('imageToWordResult').style.display = 'block';

        const downloadLink = document.getElementById('downloadText');
        const blob = new Blob([text], { type: 'text/plain' });
        downloadLink.href = URL.createObjectURL(blob);

        let extension = 'txt';
        if (outputFormat === 'docx') extension = 'docx';
        else if (outputFormat === 'pdf') extension = 'pdf';
        downloadLink.download = `extracted_text.${extension}`;
        downloadLink.style.display = 'inline-block';
      }).catch(err => {
        console.error(err);
        alert('文字识别失败，请重试');
        document.getElementById('ocrLoading').style.display = 'none';
      });
    };
  }
};
