// 释放时间计算器
export default {
  id: 'compressorRelease',
  title: '释放时间计算器',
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
        <button class="btn btn-primary" onclick="window.calculateCompressorRelease()">计算</button>
      </div>
      <div id="compressorResult" class="result-container" style="display: none;">
        <h3>压缩释放时间参考值</h3>
        <div id="resultContainer" class="result-details"></div>
        <a id="downloadCompressorResult" class="download-btn" href="#" download="compressor_release.txt">下载结果</a>
      </div>
      <div class="audio-table-container" style="margin-top: 20px;">
        <table>
          <thead>
            <tr>
              <th>乐器</th>
              <th>启动时间</th>
              <th>释放时间</th>
              <th>压缩比</th>
              <th>阈值参考</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            <tr class="category-header"><td colspan="6">弦乐器</td></tr>
            <tr><td class="instrument">原声吉他</td><td><span class="param-range">5-50ms</span><span class="param-value">20ms</span></td><td><span class="param-range">50-300ms</span><span class="param-value" id="AGuitarRelease">150ms</span></td><td><span class="param-range">2:1-4:1</span><span class="param-value">3:1</span></td><td>-15至-20dB</td><td>指弹需更快的释放</td></tr>
            <tr><td class="instrument">电吉他(清音)</td><td><span class="param-range">5-30ms</span><span class="param-value">15ms</span></td><td><span class="param-range">40-250ms</span><span class="param-value" id="EGuitarRelease">120ms</span></td><td><span class="param-range">2:1-4:1</span><span class="param-value">3:1</span></td><td>-18至-22dB</td><td>失真吉他可适当增加压缩比</td></tr>
            <tr class="category-header"><td colspan="6">贝斯</td></tr>
            <tr><td class="instrument">贝斯(指弹)</td><td><span class="param-range">1-30ms</span><span class="param-value">10ms</span></td><td><span class="param-range">20-200ms</span><span class="param-value" id="bassRelease">50ms</span></td><td><span class="param-range">3:1-6:1</span><span class="param-value">4:1</span></td><td>-10至-18dB</td><td>控制低频稳定性,根据乐曲风格调整</td></tr>
            <tr><td class="instrument">贝斯(Slap)</td><td><span class="param-range">1-10ms</span><span class="param-value">5ms</span></td><td><span class="param-range">50-150ms</span><span class="param-value" id="slapBassRelease">80ms</span></td><td><span class="param-range">4:1-8:1</span><span class="param-value">6:1</span></td><td>-6至-12dB</td><td>SLAP需要快速启动捕捉音头</td></tr>
            <tr class="category-header"><td colspan="6">人声</td></tr>
            <tr><td class="instrument">人声(流行)</td><td><span class="param-range">1-30ms</span><span class="param-value">10ms</span></td><td><span class="param-range">50-300ms</span><span class="param-value" id="vocalRelease">100ms</span></td><td><span class="param-range">2:1-5:1</span><span class="param-value">3:1</span></td><td>-15至-20dB</td><td>保留情感表达,避免"抽吸"感</td></tr>
            <tr class="category-header"><td colspan="6">键盘乐器</td></tr>
            <tr><td class="instrument">原声钢琴</td><td><span class="param-range">10-50ms</span><span class="param-value">25ms</span></td><td><span class="param-range">100-1000ms</span><span class="param-value" id="pianoRelease">300ms</span></td><td><span class="param-range">2:1-4:1</span><span class="param-value">2:1</span></td><td>-12至-18dB</td><td>古典作品通常不加压缩</td></tr>
            <tr><td class="instrument">电钢琴</td><td><span class="param-range">5-40ms</span><span class="param-value">20ms</span></td><td><span class="param-range">50-400ms</span><span class="param-value" id="EPianoRelease">200ms</span></td><td><span class="param-range">2:1-4:1</span><span class="param-value">3:1</span></td><td>-15至-20dB</td><td>流行编曲中常用适度压缩</td></tr>
            <tr class="category-header"><td colspan="6">打击乐器</td></tr>
            <tr><td class="instrument">底鼓(Kick)</td><td><span class="param-range">1-30ms</span><span class="param-value">10ms</span></td><td><span class="param-range">20-200ms</span><span class="param-value" id="kickRelease">50ms</span></td><td><span class="param-range">2:1-6:1</span><span class="param-value">4:1</span></td><td>短启动增力度,长启动增弹性</td><td class="important-note">EDM用高压缩比(6:1)+短释放(30ms)塑形</td></tr>
            <tr><td class="instrument">军鼓(Snare)</td><td><span class="param-range">5-30ms</span><span class="param-value">15ms</span></td><td><span class="param-range">50-300ms</span><span class="param-value" id="snareRelease">150ms</span></td><td><span class="param-range">3:1-8:1</span><span class="param-value">4:1</span></td><td>控制瞬态冲击,增强鼓腔共鸣</td><td class="important-note">录音过爆时用极限压缩(8:1+5ms)修复</td></tr>
            <tr><td class="instrument">通鼓(Toms)</td><td><span class="param-range">10-40ms</span><span class="param-value">20ms</span></td><td><span class="param-range">100-500ms</span><span class="param-value" id="tomRelease">250ms</span></td><td><span class="param-range">3:1-5:1</span><span class="param-value">4:1</span></td><td>平衡击打感与共鸣衰减</td><td>大通鼓用慢释放(400ms)匹配低频衰减</td></tr>
            <tr class="category-header"><td colspan="6">管弦乐器</td></tr>
            <tr><td class="instrument">弦乐队(合奏)</td><td><span class="param-range">20-100ms</span><span class="param-value">50ms</span></td><td><span class="param-range">200ms-1s+</span><span class="param-value" id="stringsRelease">500ms</span></td><td><span class="param-range">1.5:1-3:1</span><span class="param-value">2:1</span></td><td>保留自然绵延感,轻微平滑动态</td><td class="important-note">高于3:1会产生机械感</td></tr>
            <tr><td class="instrument">管乐(萨克斯/小号)</td><td><span class="param-range">10-40ms</span><span class="param-value">25ms</span></td><td><span class="param-range">100-500ms</span><span class="param-value" id="windRelease">200ms</span></td><td><span class="param-range">2:1-5:1</span><span class="param-value">3:1</span></td><td>控制强音爆发,保留气息细节</td><td class="important-note">爵士乐solo宜低压缩比(2:1)</td></tr>
            <tr class="category-header"><td colspan="6">中国传统乐器</td></tr>
            <tr><td class="instrument">大鼓/堂鼓</td><td><span class="param-range">1-20ms</span><span class="param-value">5ms</span></td><td><span class="param-range">100-600ms</span><span class="param-value" id="chineseKickRelease">300ms</span></td><td><span class="param-range">3:1-6:1</span><span class="param-value">4:1</span></td><td>增强击打瞬间的冲击力</td><td>根据乐曲需要调整启动/释放</td></tr>
            <tr><td class="instrument">二胡</td><td><span class="param-range">20-80ms</span><span class="param-value">40ms</span></td><td><span class="param-range">100-500ms</span><span class="param-value" id="erhuKickRelease">200ms</span></td><td><span class="param-range">2:1-4:1</span><span class="param-value">2.5:1</span></td><td>保留揉弦与滑音的韵味</td><td>过快的启动会削弱琴弓的"擦弦"质感</td></tr>
            <tr><td class="instrument">笛子/箫</td><td><span class="param-range">5-25ms</span><span class="param-value">10ms</span></td><td><span class="param-range">50-300ms</span><span class="param-value" id="diziRelease">120ms</span></td><td><span class="param-range">2:1-5:1</span><span class="param-value">3:1</span></td><td>控制高音区的气息爆发音</td><td>针对花舌等技巧，释放时间不宜过慢</td></tr>
            <tr><td class="instrument">古筝/琵琶</td><td><span class="param-range">10-40ms</span><span class="param-value">20ms</span></td><td><span class="param-range">100-400ms</span><span class="param-value" id="guzhengRelease">250ms</span></td><td><span class="param-range">2:1-4:1</span><span class="param-value">3:1</span></td><td>保留"劈、托、抹"等指法音头</td><td>扫摇等激烈技法可提高压缩比</td></tr>
            <tr><td class="instrument">古琴</td><td><span class="param-range">30-150ms+</span><span class="param-value">80ms</span></td><td><span class="param-range">300ms-2s+</span><span class="param-value" id="guqinRelease">800ms</span></td><td><span class="param-range">1.5:1-2.5:1</span><span class="param-value">2:1</span></td><td>极其谨慎地处理</td><td class="important-note">压缩比绝对不要超过3:1</td></tr>
          </tbody>
        </table>
      </div>
      <div class="footer-note"><p>注：参数值为通用参考范围，实际应用需根据具体音频素材和音乐风格调整</p></div>
    `;
  },
  init() {
    const bpmInput = document.getElementById('bpmInput');
    const bpmNumber = document.getElementById('bpmNumber');

    bpmInput?.addEventListener('input', () => {
      bpmNumber.value = bpmInput.value;
      window.calculateCompressorRelease();
    });
    bpmNumber?.addEventListener('input', () => {
      bpmInput.value = bpmNumber.value;
      window.calculateCompressorRelease();
    });

    window.calculateCompressorRelease = () => {
      const bpm = parseFloat(bpmInput.value);

      if (!bpm || bpm < 1 || bpm > 300) {
        return;
      }

      const instrumentReleases = [
        { id: 'kickRelease', ref: 50 },
        { id: 'snareRelease', ref: 150 },
        { id: 'tomRelease', ref: 250 },
        { id: 'bassRelease', ref: 50 },
        { id: 'slapBassRelease', ref: 80 },
        { id: 'vocalRelease', ref: 100 },
        { id: 'AGuitarRelease', ref: 150 },
        { id: 'EGuitarRelease', ref: 120 },
        { id: 'pianoRelease', ref: 300 },
        { id: 'EPianoRelease', ref: 200 },
        { id: 'stringsRelease', ref: 500 },
        { id: 'windRelease', ref: 200 },
        { id: 'chineseKickRelease', ref: 300 },
        { id: 'erhuKickRelease', ref: 200 },
        { id: 'diziRelease', ref: 120 },
        { id: 'guzhengRelease', ref: 250 },
        { id: 'guqinRelease', ref: 800 }
      ];

      instrumentReleases.forEach(({ id, ref }) => {
        const values = calculateValues2(bpm, ref);
        let output = values.length > 1 ? values[1] : values[0];
        output = parseFloat(output.toFixed(2));
        const el = document.getElementById(id);
        if (el) el.textContent = output + 'ms';
      });

      document.getElementById('compressorResult').style.display = 'block';
    };

    function calculateValues2(bpm, referenceValue) {
      const value = 60000 / (bpm * 64);
      const epsilon = 1e-10;

      if (Math.abs(value - referenceValue) < epsilon) return [value];

      const n = Math.floor((referenceValue + epsilon) / value);
      const candidate1 = n * value;
      const candidate2 = (n + 1) * value;

      if (candidate1 <= 0) return [candidate2];
      if (Math.abs(candidate1 - referenceValue) < epsilon) return [candidate1];
      if (Math.abs(candidate2 - referenceValue) < epsilon) return [candidate2];

      return [candidate1, candidate2];
    }

    // 自动计算
    if (document.getElementById('bpmInput')) {
      window.calculateCompressorRelease();
    }
  }
};
