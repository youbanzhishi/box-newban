// 短链生成工具
export default {
  id: 'urlShortener',
  title: '短链生成',
  render() {
    return `
      <div class="form-group">
        <label for="longUrl">长URL</label>
        <input type="url" id="longUrl" placeholder="输入要缩短的URL">
      </div>
      <div class="form-group">
        <label for="customAlias">自定义别名（可选）</label>
        <input type="text" id="customAlias" placeholder="输入自定义短码">
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.generateShortUrl()">生成短链</button>
      </div>
      <div id="shortenerResult" class="result-container" style="display: none;">
        <h3>短链生成成功</h3>
        <p>短链接: <span id="shortUrl" style="color: var(--primary-color); font-weight: bold;"></span></p>
        <button class="btn btn-primary" onclick="window.copyShortUrl()">复制短链</button>
      </div>
    `;
  },
  init() {
    window.generateShortUrl = () => {
      const longUrl = document.getElementById('longUrl').value;
      const customAlias = document.getElementById('customAlias').value;

      if (!longUrl) {
        alert('请输入长URL');
        return;
      }

      let shortUrl;
      if (customAlias) {
        shortUrl = window.location.origin + '/s/' + customAlias;
      } else {
        const shortCode = Math.random().toString(36).substring(2, 8);
        shortUrl = window.location.origin + '/s/' + shortCode;
      }

      const urlMappings = JSON.parse(localStorage.getItem('urlMappings') || '{}');
      urlMappings[shortUrl] = longUrl;
      localStorage.setItem('urlMappings', JSON.stringify(urlMappings));

      document.getElementById('shortUrl').textContent = shortUrl;
      document.getElementById('shortenerResult').style.display = 'block';
    };

    window.copyShortUrl = () => {
      const shortUrl = document.getElementById('shortUrl').textContent;
      if (!shortUrl) {
        alert('请先生成短链');
        return;
      }

      navigator.clipboard.writeText(shortUrl)
        .then(() => alert('短链已复制到剪贴板'))
        .catch(err => {
          console.error('复制失败:', err);
          alert('复制失败，请手动复制');
        });
    };
  }
};
