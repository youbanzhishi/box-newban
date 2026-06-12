// 复利逆推计算器
export default {
  id: 'reverseCompoundInterest',
  title: '复利逆推计算器',
  render() {
    return `
      <div class="form-group">
        <label for="reversePrincipal">本金（元）</label>
        <input type="number" id="reversePrincipal" placeholder="请输入初始投资金额">
      </div>
      <div class="form-group">
        <label for="reverseFinalAmount">最终资产（元）</label>
        <input type="number" id="reverseFinalAmount" placeholder="请输入最终获得的金额">
      </div>
      <div class="form-group">
        <label for="reverseTime">投资时间（年）</label>
        <input type="number" id="reverseTime" placeholder="请输入投资年限">
      </div>
      <div class="form-group">
        <label for="reverseCompoundFrequency">复利频率</label>
        <select id="reverseCompoundFrequency">
          <option value="1">每年</option>
          <option value="2">每半年</option>
          <option value="4">每季度</option>
          <option value="12">每月</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.calculateReverseCompoundInterest()">计算年化收益</button>
      </div>
      <div id="reverseResult" class="result-container" style="display: none;">
        <h3>计算结果</h3>
        <div class="result-card">
          <div class="result-value" id="reverseResultValue">0.00%</div>
          <div class="result-details">
            <div class="result-item">
              <div class="label">本金</div>
              <div class="value" id="reverseResultPrincipal">0.00</div>
            </div>
            <div class="result-item">
              <div class="label">最终资产</div>
              <div class="value" id="reverseResultFinalAmount">0.00</div>
            </div>
            <div class="result-item">
              <div class="label">投资时间</div>
              <div class="value" id="reverseResultTime">0</div>
            </div>
            <div class="result-item">
              <div class="label">复利频率</div>
              <div class="value" id="reverseResultFrequency">每年</div>
            </div>
          </div>
          <div class="visualization" id="reverseVisualization"></div>
        </div>
        <a id="downloadReverseResult" class="download-btn" href="#" download="reverse_compound_result.txt">下载结果</a>
      </div>
    `;
  },
  init() {
    window.calculateReverseCompoundInterest = () => {
      const principal = parseFloat(document.getElementById('reversePrincipal').value);
      const finalAmount = parseFloat(document.getElementById('reverseFinalAmount').value);
      const time = parseFloat(document.getElementById('reverseTime').value);
      const frequency = parseFloat(document.getElementById('reverseCompoundFrequency').value);

      if (!principal || !finalAmount || !time) {
        alert('请填写所有字段');
        return;
      }

      if (principal <= 0 || finalAmount <= 0 || time <= 0) {
        alert('输入值必须大于0');
        return;
      }

      if (finalAmount < principal) {
        alert('最终资产不能小于本金');
        return;
      }

      const ratio = finalAmount / principal;
      const exponent = 1 / time;
      const base = Math.pow(ratio, exponent);
      const rate = (base - 1) * 100;
      const ratePercent = rate.toFixed(2);

      document.getElementById('reverseResultValue').textContent = ratePercent + '%';
      document.getElementById('reverseResultPrincipal').textContent = principal.toFixed(2);
      document.getElementById('reverseResultFinalAmount').textContent = finalAmount.toFixed(2);
      document.getElementById('reverseResultTime').textContent = time;

      const frequencyMap = { 1: '每年', 2: '每半年', 4: '每季度', 12: '每月' };
      document.getElementById('reverseResultFrequency').textContent = frequencyMap[frequency] || frequency + '次/年';

      document.getElementById('reverseResult').style.display = 'block';
      createVisualization(principal, finalAmount, time);

      const downloadLink = document.getElementById('downloadReverseResult');
      const resultText = `复利逆推计算结果：
本金: ${principal.toFixed(2)} 元
最终资产: ${finalAmount.toFixed(2)} 元
投资时间: ${time} 年
复利频率: ${frequencyMap[frequency] || frequency + '次/年'}
年化收益率: ${ratePercent}%
      `;
      const blob = new Blob([resultText], { type: 'text/plain' });
      downloadLink.href = URL.createObjectURL(blob);
    };

    function createVisualization(principal, finalAmount, years) {
      const container = document.getElementById('reverseVisualization');
      container.innerHTML = '';

      const visualization = document.createElement('div');
      visualization.className = 'visualization';

      const principalBar = document.createElement('div');
      principalBar.className = 'bar';
      principalBar.style.height = '40px';
      principalBar.style.backgroundColor = '#4361ee';
      const principalLabel = document.createElement('div');
      principalLabel.className = 'bar-label';
      principalLabel.textContent = '本金';
      const principalValue = document.createElement('div');
      principalValue.className = 'bar-value';
      principalValue.textContent = principal.toFixed(2);
      principalBar.appendChild(principalValue);
      principalBar.appendChild(principalLabel);
      visualization.appendChild(principalBar);

      const finalBar = document.createElement('div');
      finalBar.className = 'bar';
      finalBar.style.height = '80px';
      finalBar.style.backgroundColor = '#4cc9f0';
      const finalLabel = document.createElement('div');
      finalLabel.className = 'bar-label';
      finalLabel.textContent = '最终资产';
      const finalValue = document.createElement('div');
      finalValue.className = 'bar-value';
      finalValue.textContent = finalAmount.toFixed(2);
      finalBar.appendChild(finalValue);
      finalBar.appendChild(finalLabel);
      visualization.appendChild(finalBar);

      container.appendChild(visualization);
    }
  }
};
