// HTML压缩工具
export default {
  id: 'htmlCompressor',
  title: 'HTML压缩工具',
  render() {
    return `
      <div class="form-group">
        <label for="htmlInput">输入HTML代码</label>
        <textarea id="htmlInput" class="code-editor" placeholder="在此粘贴您的HTML代码..."></textarea>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.compressHTML()">压缩代码</button>
      </div>
      <div id="compressionResult" class="result-container" style="display: none;">
        <h3>压缩结果</h3>
        <div class="code-compare">
          <div class="code-compare-box">
            <div class="code-compare-title">原始代码</div>
            <div id="originalCode" class="code-compare-content"></div>
            <div class="stat-label">字符数: <span id="originalLength">0</span></div>
          </div>
          <div class="code-compare-box">
            <div class="code-compare-title">压缩后代码</div>
            <div id="compressedCode" class="code-compare-content compressed-result"></div>
            <div class="stat-label">字符数: <span id="compressedLength">0</span></div>
            <button class="copy-btn" onclick="window.copyCompressedCode()">复制压缩代码</button>
          </div>
        </div>
        <div class="compression-stats">
          <div class="stat-item">
            <div class="stat-label">压缩率</div>
            <div class="stat-value compression-ratio" id="compressionRatio">0%</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">节省空间</div>
            <div class="stat-value" id="spaceSaved">0 字符</div>
          </div>
        </div>
        <a id="downloadCompressed" class="download-btn" href="#" download="compressed.html">下载压缩文件</a>
      </div>
    `;
  },
  init() {
    window.compressHTML = () => {
      const htmlInput = document.getElementById('htmlInput').value;
      if (!htmlInput.trim()) {
        alert('请输入HTML代码');
        return;
      }

      const resultContainer = document.getElementById('compressionResult');
      resultContainer.style.display = 'block';

      document.getElementById('originalCode').textContent = htmlInput;
      document.getElementById('originalLength').textContent = htmlInput.length + ' 字符';

      const compressedHTML = htmlInput
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/>\s+</g, '><')
        .replace(/\s+(?=<)/g, '')
        .replace(/(?<=>)\s+/g, '')
        .replace(/\s*([{}>;:])\s*/g, '$1')
        .replace(/\s?=\s?/g, '=');

      document.getElementById('compressedCode').textContent = compressedHTML;
      document.getElementById('compressedLength').textContent = compressedHTML.length + ' 字符';

      const originalLength = htmlInput.length;
      const compressedLength = compressedHTML.length;
      const spaceSaved = originalLength - compressedLength;
      const compressionRatio = Math.round((spaceSaved / originalLength) * 100);

      document.getElementById('compressionRatio').textContent = compressionRatio + '%';
      document.getElementById('spaceSaved').textContent = spaceSaved + ' 字符';

      const downloadLink = document.getElementById('downloadCompressed');
      const blob = new Blob([compressedHTML], { type: 'text/html' });
      downloadLink.href = URL.createObjectURL(blob);
      downloadLink.download = 'compressed.html';
    };

    window.copyCompressedCode = () => {
      const compressedCode = document.getElementById('compressedCode').textContent;
      navigator.clipboard.writeText(compressedCode)
        .then(() => alert('压缩代码已复制到剪贴板'))
        .catch(err => {
          console.error('复制失败:', err);
          alert('复制失败，请手动复制代码');
        });
    };
  }
};
