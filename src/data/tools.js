// 工具元数据
const tools = [
  {
    id: 'imageToWord',
    title: '图片转Word',
    icon: 'file-word',
    description: '将图片中的内容转换为可编辑的Word文档，支持多种图片格式。',
    category: 'image',
    button_text: '使用工具'
  },
  {
    id: 'imageCompressor',
    title: '图片无损压缩',
    icon: 'compress-arrows-alt',
    description: '压缩图片大小而不损失质量，支持PNG、JPG、WEBP格式。',
    category: 'image',
    button_text: '使用工具'
  },
  {
    id: 'imageResize',
    title: '图片尺寸调整',
    icon: 'expand-arrows-alt',
    description: '调整图片尺寸，支持保持宽高比和多种尺寸预设选项。',
    category: 'image',
    button_text: '使用工具'
  },
  {
    id: 'watermark',
    title: '图片添加水印',
    icon: 'tint',
    description: '为图片添加文字或图片水印，保护您的版权和内容。',
    category: 'image',
    button_text: '使用工具'
  },
  {
    id: 'compoundInterest',
    title: '复利计算器',
    icon: 'calculator',
    description: '计算复利投资收益，帮助您做出更明智的投资决策。',
    category: 'other',
    button_text: '使用工具'
  },
  {
    id: 'reverseCompoundInterest',
    title: '复利逆推计算器',
    icon: 'search-dollar',
    description: '根据本金、最终资产和时间，计算年化收益率。',
    category: 'other',
    button_text: '使用工具'
  },
  {
    id: 'qrGenerator',
    title: '二维码生成',
    icon: 'qrcode',
    description: '生成自定义二维码，支持文本、URL、联系方式等多种内容。',
    category: 'text',
    button_text: '使用工具'
  },
  {
    id: 'pdfTools',
    title: 'PDF工具包',
    icon: 'file-pdf',
    description: 'PDF合并、分割、压缩和转换工具。',
    category: 'text',
    button_text: '使用工具'
  },
  {
    id: 'm3u8Downloader',
    title: 'm3u8视频下载',
    icon: 'download',
    description: '下载m3u8视频流并转换为MP4格式，支持批量下载。',
    category: 'video',
    button_text: '使用工具'
  },
  {
    id: 'videoConverter',
    title: '视频转换',
    icon: 'film',
    description: '转换视频格式，支持MP4、AVI、MOV等格式。',
    category: 'video',
    button_text: '使用工具'
  },
  {
    id: 'lrcToSrt',
    title: 'LRC转SRT',
    icon: 'music',
    description: '将LRC歌词文件转换为SRT字幕文件。',
    category: 'text',
    button_text: '使用工具'
  },
  {
    id: 'textEncrypt',
    title: '文本加密解密',
    icon: 'lock',
    description: '使用AES算法加密和解密文本内容。',
    category: 'text',
    button_text: '使用工具'
  },
  {
    id: 'htmlCompressor',
    title: 'HTML压缩工具',
    icon: 'file-code',
    description: '将HTML代码压缩成一行，减少文件大小，提高加载速度。',
    category: 'text',
    button_text: '使用工具'
  },
  {
    id: 'urlShortener',
    title: '短链生成',
    icon: 'link',
    description: '将长URL转换为短链接，方便分享和使用。',
    category: 'text',
    button_text: '使用工具'
  },
  {
    id: 'bpmCalculator',
    title: '歌曲BPM计算器',
    icon: 'drum',
    description: '通过敲击空格键或点击按钮计算歌曲的每分钟节拍数(BPM)。',
    category: 'audio',
    button_text: '使用工具'
  },
  {
    id: 'reverbCalculator',
    title: '混响时间计算器',
    icon: 'wave-square',
    description: '根据BPM计算房间、板式和厅堂混响的预延迟和混响时间参考值',
    category: 'audio',
    button_text: '使用工具'
  },
  {
    id: 'compressorRelease',
    title: '释放时间计算器',
    icon: 'stopwatch',
    description: '根据BPM值计算常见乐器的压缩释放时间参考值',
    category: 'audio',
    button_text: '使用工具'
  },
  {
    id: 'musicRelease',
    title: '音乐发行查询',
    icon: 'music',
    description: '查询歌曲在全球音乐平台的发行情况',
    category: 'audio',
    button_text: '打开查询'
  },
  {
    id: 'liveStream',
    title: '在线直播',
    icon: 'video',
    description: '输入直播链接，实时观看在线直播内容。',
    category: 'video',
    button_text: '使用工具'
  },
  {
    id: 'tvChannels',
    title: '在线看电视',
    icon: 'tv',
    description: '观看国内各大电视频道的直播内容。',
    category: 'video',
    button_text: '开始观看'
  },
  {
    id: 'dailyNews',
    title: '每日新闻',
    icon: 'newspaper',
    description: '浏览当日最新新闻简讯，了解时事动态。',
    category: 'other',
    button_text: '查看新闻'
  },
  {
    id: 'workflowSystem',
    title: '工作流系统',
    icon: 'project-diagram',
    description: '创建和管理自动化工作流程，可视化任务编排。',
    category: 'other',
    button_text: '使用工具'
  },
  {
    id: 'fcGames',
    title: 'FC在线游戏',
    icon: 'gamepad',
    description: '重温经典FC游戏，包含超级玛丽、魂斗罗等多款经典游戏。',
    category: 'other',
    button_text: '点击进入'
  }
];

export default tools;
