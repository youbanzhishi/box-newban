// BPM计算器
export default {
  id: 'bpmCalculator',
  title: '歌曲BPM计算器',
  render() {
    return `
      <div class="bpm-container">
        <div class="bpm-header">
          <h3>BPM计算器</h3>
          <p>点击或按空格键计算歌曲BPM</p>
        </div>
        <div class="bpm-display" id="bpmDisplay">0</div>
        <div class="tap-area" id="tapButton">
          <div class="tap-instruction">点击区域</div>
          <div class="tap-count">敲击次数: <span id="tapCount">0</span></div>
        </div>
        <div class="visualizer">
          <div class="beat-bar" id="beatBar"></div>
          <div class="beat-indicator" id="beatIndicator"></div>
        </div>
        <div class="controls">
          <button class="btn btn-secondary" id="resetBtn">重置</button>
          <button class="btn btn-primary" id="infoBtn">使用说明</button>
        </div>
        <p class="hint">提示: 至少敲击4次才能获得准确结果</p>
      </div>
    `;
  },
  init() {
    let tapTimes = [];
    let lastTapTime = 0;

    const bpmDisplay = document.getElementById('bpmDisplay');
    const tapCount = document.getElementById('tapCount');
    const tapButton = document.getElementById('tapButton');
    const resetBtn = document.getElementById('resetBtn');
    const infoBtn = document.getElementById('infoBtn');
    const beatBar = document.getElementById('beatBar');
    const beatIndicator = document.getElementById('beatIndicator');

    function tap() {
      const now = Date.now();
      if (now - lastTapTime < 100) return;
      lastTapTime = now;

      tapTimes.push(now);
      if (tapTimes.length > 10) tapTimes.shift();

      updateBpmDisplay();
      animateBeat();
      calculateBpm();
    }

    function updateBpmDisplay() {
      tapCount.textContent = tapTimes.length.toString();
      if (tapTimes.length > 0) {
        bpmDisplay.classList.add('active');
        setTimeout(() => bpmDisplay.classList.remove('active'), 300);
      }
    }

    function calculateBpm() {
      if (tapTimes.length < 2) {
        bpmDisplay.textContent = '0';
        return;
      }
      const intervals = [];
      for (let i = 1; i < tapTimes.length; i++) {
        intervals.push(tapTimes[i] - tapTimes[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const bpm = Math.round(60000 / avgInterval);
      bpmDisplay.textContent = bpm;
    }

    function animateBeat() {
      beatIndicator.classList.remove('active');
      setTimeout(() => beatIndicator.classList.add('active'), 10);
      beatBar.style.transform = 'scaleX(1)';
      setTimeout(() => beatBar.style.transform = 'scaleX(0)', 100);
    }

    function resetBpm() {
      tapTimes = [];
      tapCount.textContent = '0';
      bpmDisplay.textContent = '0';
    }

    function showInstructions() {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      let instructions = '使用说明：\n\n1. 随着歌曲节奏点击蓝色区域\n';
      if (!isMobile) instructions += '2. 或者按空格键记录节拍\n';
      instructions += '3. 至少敲击4次才能获得准确结果\n4. 点击重置按钮可以重新开始\n\n';
      if (isMobile) {
        instructions += '移动端提示：请确保在安静环境下使用，点击区域时尽量保持节奏稳定';
      } else {
        instructions += '桌面端提示：可以使用空格键代替点击';
      }
      alert(instructions);
    }

    tapButton.addEventListener('click', tap);
    resetBtn.addEventListener('click', resetBpm);
    infoBtn.addEventListener('click', showInstructions);
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        tap();
      }
    });
  }
};
