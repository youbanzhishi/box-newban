// 复利计算器
export default {
  id: 'compoundInterest',
  title: '复利计算器',
  render() {
    return `
      <div class="form-group">
        <label for="principal">本金 (元)</label>
        <input type="number" id="principal" placeholder="输入初始投资金额">
      </div>
      <div class="form-group">
        <label for="rate">年利率 (%)</label>
        <input type="number" id="rate" step="0.1" placeholder="输入年利率">
      </div>
      <div class="form-group">
        <label for="time">投资年限</label>
        <input type="number" id="time" placeholder="输入投资年限">
      </div>
      <div class="form-group">
        <label for="compoundFrequency">复利频率</label>
        <select id="compoundFrequency">
          <option value="1">每年</option>
          <option value="2">每半年</option>
          <option value="4">每季度</option>
          <option value="12">每月</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.calculateCompoundInterest()">计算</button>
      </div>
      <div id="result" class="result-container" style="display: none;">
        <h3>计算结果</h3>
        <p id="resultText"></p>
        <a id="downloadResult" class="download-btn" href="#" download="复利计算结果.txt" style="display: none;">下载结果</a>
      </div>
    `;
  },
  init() {
    window.calculateCompoundInterest = () => {
      const principal = parseFloat(document.getElementById('principal').value);
      const rate = parseFloat(document.getElementById('rate').value) / 100;
      const time = parseFloat(document.getElementById('time').value);
      const frequency = parseFloat(document.getElementById('compoundFrequency').value);

      if (!principal || !rate || !time) {
        alert('请填写所有字段');
        return;
      }

      const amount = principal * Math.pow(1 + rate / frequency, frequency * time);
      const interest = amount - principal;

      const resultText = `
        初始本金: <b>${principal.toFixed(2)}</b> 元<br>
        最终金额: <b>${amount.toFixed(2)}</b> 元<br>
        利息收益: <b>${interest.toFixed(2)}</b> 元
      `;

      document.getElementById('resultText').innerHTML = resultText;
      document.getElementById('result').style.display = 'block';

      const downloadLink = document.getElementById('downloadResult');
      const blob = new Blob([resultText.replace(/<br>/g, '\n').replace(/<b>/g, '').replace(/<\/b>/g, '')], { type: 'text/plain' });
      downloadLink.href = URL.createObjectURL(blob);
      downloadLink.style.display = 'inline-block';
    };
  }
};
