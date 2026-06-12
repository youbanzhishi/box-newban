// 混响时间计算器
export default {
  id: 'reverbCalculator',
  title: '混响时间计算器',
  render() {
    return `
      <div class="form-group">
        <label>BPM值</label>
        <div class="bpm-input-container">
          <input type="range" id="bpmInput" class="bpm-slider" min="40" max="200" value="120">
          <input type="number" id="bpmNumber" class="bpm-number" min="40" max="200" value="120">
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.calculateReverbTimes()">计算</button>
      </div>
      <div id="reverbResult" class="result-container" style="display: none;">
        <h3>混响时间计算结果</h3>
        <div class="reverb-results">
          <div class="reverb-result-card">
            <h3>房间混响</h3>
            <div class="reverb-param">
              <div class="param-label">发送量</div>
              <div class="param-value">-15 至 -20 dB</div>
            </div>
            <div class="reverb-param">
              <div class="param-label">预延迟</div>
              <div class="param-value" id="roomPreDelay">0ms</div>
            </div>
            <div class="reverb-param">
              <div class="param-label">衰减时间</div>
              <div class="param-value" id="roomDecay">0秒</div>
            </div>
          </div>
          <div class="reverb-result-card">
            <h3>板式混响</h3>
            <div class="reverb-param">
              <div class="param-label">发送量</div>
              <div class="param-value">0 dB</div>
            </div>
            <div class="reverb-param">
              <div class="param-label">预延迟</div>
              <div class="param-value" id="platePreDelay">0ms</div>
            </div>
            <div class="reverb-param">
              <div class="param-label">衰减时间</div>
              <div class="param-value" id="plateDecay">0秒</div>
            </div>
          </div>
          <div class="reverb-result-card">
            <h3>厅堂混响</h3>
            <div class="reverb-param">
              <div class="param-label">发送量</div>
              <div class="param-value">-8 至 -12 dB</div>
            </div>
            <div class="reverb-param">
              <div class="param-label">预延迟</div>
              <div class="param-value" id="hallPreDelay">0ms</div>
            </div>
            <div class="reverb-param">
              <div class="param-label">衰减时间</div>
              <div class="param-value" id="hallDecay">0秒</div>
            </div>
          </div>
        </div>
        <a id="downloadReverbResult" class="download-btn" href="#" download="reverb_result.txt">下载结果</a>
      </div>
    `;
  },
  init() {
    const bpmInput = document.getElementById('bpmInput');
    const bpmNumber = document.getElementById('bpmNumber');

    bpmInput?.addEventListener('input', () => {
      bpmNumber.value = bpmInput.value;
    });
    bpmNumber?.addEventListener('input', () => {
      bpmInput.value = bpmNumber.value;
    });

    window.calculateReverbTimes = () => {
      const bpm = parseFloat(bpmInput.value);

      if (!bpm || bpm < 1 || bpm > 300) {
        alert('请输入有效的BPM值（1-300之间）');
        return;
      }

      const roomPreDelayValues = calculateValues1(bpm, 0, 10);
      const platePreDelayValues = calculateValues1(bpm, 10, 30);
      const hallPreDelayValues = calculateValues1(bpm, 20, 40);
      const roomDecayValues = calculateValues1(bpm, 400, 1000);
      const plateDecayValues = calculateValues1(bpm, 1500, 2500);
      const hallDecayValues = calculateValues1(bpm, 2000, 4000);

      document.getElementById('reverbResult').style.display = 'block';

      document.getElementById('roomPreDelay').textContent = roomPreDelayValues[1] ? roomPreDelayValues[1].value.toFixed(2) + 'ms' : roomPreDelayValues[0]?.value.toFixed(2) + 'ms';
      document.getElementById('platePreDelay').textContent = platePreDelayValues[1] ? platePreDelayValues[1].value.toFixed(2) + 'ms' : platePreDelayValues[0]?.value.toFixed(2) + 'ms';
      document.getElementById('hallPreDelay').textContent = hallPreDelayValues[1] ? hallPreDelayValues[1].value.toFixed(2) + 'ms' : hallPreDelayValues[0]?.value.toFixed(2) + 'ms';
      document.getElementById('roomDecay').textContent = roomDecayValues[1] ? (roomDecayValues[1].value / 1000).toFixed(2) + '秒' : (roomDecayValues[0]?.value / 1000).toFixed(2) + '秒';
      document.getElementById('plateDecay').textContent = plateDecayValues[1] ? (plateDecayValues[1].value / 1000).toFixed(2) + '秒' : (plateDecayValues[0]?.value / 1000).toFixed(2) + '秒';
      document.getElementById('hallDecay').textContent = hallDecayValues[1] ? (hallDecayValues[1].value / 1000).toFixed(2) + '秒' : (hallDecayValues[0]?.value / 1000).toFixed(2) + '秒';

      const resultText = `混响时间计算结果 (基于 ${bpm} BPM):\n\n房间混响: 发送量 -15至-20dB, 预延迟 ${document.getElementById('roomPreDelay').textContent}, 衰减时间 ${document.getElementById('roomDecay').textContent}\n板式混响: 发送量 0dB, 预延迟 ${document.getElementById('platePreDelay').textContent}, 衰减时间 ${document.getElementById('plateDecay').textContent}\n厅堂混响: 发送量 -8至-12dB, 预延迟 ${document.getElementById('hallPreDelay').textContent}, 衰减时间 ${document.getElementById('hallDecay').textContent}`;
      const blob = new Blob([resultText], { type: 'text/plain' });
      document.getElementById('downloadReverbResult').href = URL.createObjectURL(blob);
    };

    function calculateValues1(bpm, min, max) {
      const values = [];
      let value = 60000 / (bpm * 64);
      while (value > max) value /= 2;
      while (value < min) value *= 2;
      while (value <= max) {
        if (value >= min) values.push({ value: parseFloat(value.toFixed(2)) });
        value *= 2;
      }
      return values;
    }

    // 自动计算
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('bpmInput')) {
        window.calculateReverbTimes();
      }
    });
  }
};
