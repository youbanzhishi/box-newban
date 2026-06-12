// 工具注册表
import imageToWord from './image-to-word.js';
import imageCompressor from './image-compressor.js';
import imageResize from './image-resize.js';
import imageWatermark from './image-watermark.js';
import compoundInterest from './compound-calculator.js';
import reverseCompoundInterest from './reverse-compound-calculator.js';
import qrGenerator from './qr-generator.js';
import pdfTools from './pdf-tools.js';
import m3u8Downloader from './m3u8-downloader.js';
import videoConverter from './video-converter.js';
import lrcToSrt from './lrc-to-srt.js';
import textEncrypt from './text-encrypt.js';
import htmlCompressor from './html-compressor.js';
import urlShortener from './url-shortener.js';
import bpmCalculator from './bpm-calculator.js';
import reverbCalculator from './reverb-calculator.js';
import compressorRelease from './compressor-release.js';
import musicRelease from './music-release.js';
import liveStream from './live-stream.js';
import tvChannels from './tv-channels.js';
import dailyNews from './daily-news.js';
import workflowSystem from './workflow-system.js';
import fcGames from './fc-games.js';

const registry = {
  imageToWord,
  imageCompressor,
  imageResize,
  watermark: imageWatermark,
  compoundInterest,
  reverseCompoundInterest,
  qrGenerator,
  pdfTools,
  m3u8Downloader,
  videoConverter,
  lrcToSrt,
  textEncrypt,
  htmlCompressor,
  urlShortener,
  bpmCalculator,
  reverbCalculator,
  compressorRelease,
  musicRelease,
  liveStream,
  tvChannels,
  dailyNews,
  workflowSystem,
  fcGames
};

export default registry;
