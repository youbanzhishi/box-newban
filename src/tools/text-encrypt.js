// 文本加密解密工具
export default {
  id: 'textEncrypt',
  title: '文本加密解密',
  render() {
    return `
      <div class="form-group">
        <label for="textInput">输入文本</label>
        <textarea id="textInput" class="text-area" placeholder="输入要加密或解密的文本"></textarea>
      </div>
      <div class="form-group">
        <label for="encryptionKey">密钥</label>
        <input type="password" id="encryptionKey" placeholder="输入加密密钥">
      </div>
      <div class="form-group">
        <label for="operation">操作</label>
        <select id="operation">
          <option value="encrypt">加密</option>
          <option value="decrypt">解密</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.processText()">执行</button>
      </div>
      <div id="textResult" class="result-container" style="display: none;">
        <h3>结果</h3>
        <textarea id="resultText" class="text-area" readonly></textarea>
        <a id="downloadText" class="download-btn" href="#" download="result.txt">下载结果</a>
      </div>
    `;
  },
  init() {
    window.processText = () => {
      const text = document.getElementById('textInput').value;
      const key = document.getElementById('encryptionKey').value;
      const operation = document.getElementById('operation').value;

      if (!text) {
        alert('请输入文本');
        return;
      }

      if (!key) {
        alert('请输入加密密钥');
        return;
      }

      let result = '';

      if (operation === 'encrypt') {
        result = encryptText(text, key);
      } else {
        try {
          result = decryptText(text, key);
        } catch (e) {
          alert('解密失败，请检查密钥是否正确');
          return;
        }
      }

      document.getElementById('textResult').style.display = 'block';
      document.getElementById('resultText').value = result;

      const downloadLink = document.getElementById('downloadText');
      const blob = new Blob([result], { type: 'text/plain' });
      downloadLink.href = URL.createObjectURL(blob);
    };

    function encryptText(text, key) {
      let result = '';
      for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        const keyChar = key.charCodeAt(i % key.length);
        const encryptedChar = charCode ^ keyChar;
        result += String.fromCharCode(encryptedChar);
      }
      return btoa(result);
    }

    function decryptText(text, key) {
      const decoded = atob(text);
      let result = '';
      for (let i = 0; i < decoded.length; i++) {
        const charCode = decoded.charCodeAt(i);
        const keyChar = key.charCodeAt(i % key.length);
        const decryptedChar = charCode ^ keyChar;
        result += String.fromCharCode(decryptedChar);
      }
      return result;
    }
  }
};
