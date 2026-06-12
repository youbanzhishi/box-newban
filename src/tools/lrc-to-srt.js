// LRC转SRT工具
export default {
  id: 'lrcToSrt',
  title: 'LRC转SRT',
  render() {
    return `
      <div class="form-group">
        <label for="lrcFile">上传LRC文件</label>
        <input type="file" id="lrcFile" accept=".lrc,.txt">
      </div>
      <div class="form-group">
        <label for="offset">时间偏移（毫秒）</label>
        <input type="number" id="offset" value="0" placeholder="输入时间偏移量">
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.convertLrcToSrt()">转换</button>
      </div>
      <div class="loading" id="lrcLoading" style="display: none;">
        <div class="spinner"></div>
        <p>正在转换...</p>
      </div>
      <div id="lrcResult" class="result-container" style="display: none;">
        <h3>转换结果</h3>
        <div class="form-group">
          <textarea id="srtPreview" class="text-area" readonly></textarea>
        </div>
        <a id="downloadSrt" class="download-btn" href="#" download="converted.srt">下载SRT文件</a>
      </div>
    `;
  },
  init() {
    window.convertLrcToSrt = () => {
      const fileInput = document.getElementById('lrcFile');
      const offset = parseInt(document.getElementById('offset').value) || 0;

      if (!fileInput.files || fileInput.files.length === 0) {
        alert('请上传LRC文件');
        return;
      }

      const file = fileInput.files[0];
      const reader = new FileReader();

      document.getElementById('lrcLoading').style.display = 'block';
      document.getElementById('lrcResult').style.display = 'none';

      reader.onload = function(e) {
        const lrcContent = e.target.result;
        const srtContent = convertLrcToSrtFormat(lrcContent, offset);

        document.getElementById('lrcLoading').style.display = 'none';
        document.getElementById('lrcResult').style.display = 'block';
        document.getElementById('srtPreview').value = srtContent;

        const downloadLink = document.getElementById('downloadSrt');
        const blob = new Blob([srtContent], { type: 'text/plain' });
        downloadLink.href = URL.createObjectURL(blob);
      };

      reader.readAsText(file);
    };

    function convertLrcToSrtFormat(lrcContent, offset = 0) {
      const lines = lrcContent.split('\n');
      let srtContent = '';
      let counter = 1;
      const lyrics = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const timeRegex = /\[(\d+):(\d+)\.(\d+)\]/g;
        let match;
        const times = [];

        while ((match = timeRegex.exec(line)) !== null) {
          const minutes = parseInt(match[1]);
          const seconds = parseInt(match[2]);
          const milliseconds = parseInt(match[3]) * 10;
          const timeMs = (minutes * 60 + seconds) * 1000 + milliseconds + offset;
          times.push(timeMs);
        }

        const text = line.replace(timeRegex, '').trim();

        for (const timeMs of times) {
          lyrics.push({ time: timeMs, text: text });
        }
      }

      lyrics.sort((a, b) => a.time - b.time);

      for (let i = 0; i < lyrics.length; i++) {
        const startTime = lyrics[i].time;
        let endTime = startTime + 3000;

        if (i < lyrics.length - 1) {
          endTime = lyrics[i + 1].time;
        }

        const startFormatted = formatSrtTime(startTime);
        const endFormatted = formatSrtTime(endTime);

        srtContent += `${counter++}\n`;
        srtContent += `${startFormatted} --> ${endFormatted}\n`;
        srtContent += `${lyrics[i].text}\n\n`;
      }

      return srtContent;
    }

    function formatSrtTime(milliseconds) {
      const hours = Math.floor(milliseconds / 3600000);
      milliseconds %= 3600000;
      const minutes = Math.floor(milliseconds / 60000);
      milliseconds %= 60000;
      const seconds = Math.floor(milliseconds / 1000);
      const millis = milliseconds % 1000;

      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')},${millis.toString().padStart(3, '0')}`;
    }
  }
};
