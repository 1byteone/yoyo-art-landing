import { expandedAsset, expandedAssets } from './expanded-assets'

export const visualFormats = [
  {
    asset: expandedAsset('media-generation-i09a-'),
    title: '桌面主视觉',
    device: '桌面',
    ratio: '7:3',
    use: '网站横幅与首页',
    shape: 'wide',
  },
  {
    asset: expandedAsset('media-generation-i09b-'),
    title: '移动主视觉',
    device: '手机',
    ratio: '9:16',
    use: '手机竖屏。机器人造型与角色表有差异。',
    shape: 'portrait',
  },
  {
    asset: expandedAsset('media-generation-i09c-'),
    title: '社交分享图',
    device: '分享',
    ratio: '1.91:1',
    use: '链接分享封面。机器人造型与角色表有差异。',
    shape: 'landscape',
  },
]

export const applications = [
  {
    asset: expandedAsset('i11a-poster-wall-single.jpg'),
    title: '海报墙',
    use: '展示线下张贴效果。当前素材为裁切版。',
  },
  {
    asset: expandedAsset('media-generation-i11b-'),
    title: 'App 引导',
    use: '用于产品欢迎页。方头机器人为场景变体。',
  },
  {
    asset: expandedAsset('media-generation-i11c-'),
    title: '演示封面',
    use: '为演示文稿留出标题与品牌落款区。',
  },
  {
    asset: expandedAsset('media-generation-i11d-'),
    title: '展位',
    use: '预览图形在展墙与展台上的组合。',
  },
  {
    asset: expandedAsset('media-generation-i17-'),
    title: '空状态',
    use: '用于暂无内容或等待创建的界面。',
  },
  {
    asset: expandedAsset('media-generation-i18-'),
    title: '印刷海报',
    use: '冬季限定，带雪花纹样。',
  },
]

const stickerNames = [
  '庆祝',
  '搬方块',
  '指路',
  '睡觉',
  '挥手',
  '点赞',
  '思考',
  '惊讶',
  '捧爱心',
  '摊手',
  '奔跑',
  '坐下',
]
const iconNames = [
  '搭建',
  '模块方块',
  '图层',
  '场景框',
  '连接网络',
  '机器人',
  '协作',
  '数据',
  '发布',
  '画布',
  '工作流',
  '前景树',
  '资产库',
  '搜索',
  '筛选',
  '下载',
  '播放',
  '暂停',
  '重置',
  '展开',
  '调色板',
  '昼夜',
  '完成',
  '节点',
]

export const stickers = expandedAssets
  .filter((asset) => asset.source.includes('/stickers/'))
  .map((asset, index) => ({ asset, title: stickerNames[index] }))

export const icons = expandedAssets
  .filter((asset) => asset.source.includes('/icons/') && asset.kind !== 'vector')
  .map((asset, index) => ({ asset, title: iconNames[index] }))

export const nodeVector = expandedAsset('24-node.svg')
export const spriteFrames = expandedAssets.filter((asset) =>
  asset.source.includes('/sprites/frame-'),
)
export const spriteAnimation = expandedAsset('jump-wave-preview.gif')

export const dayNightScenes = [
  {
    title: '工坊',
    day: expandedAsset('media-generation-01-'),
    night: expandedAsset('media-generation-i14-dark-01-'),
  },
  {
    title: '图书馆',
    day: expandedAsset('media-generation-06-'),
    night: expandedAsset('media-generation-i14-dark-06-'),
  },
  {
    title: '设计工作室',
    day: expandedAsset('media-generation-09-'),
    night: expandedAsset('media-generation-i14-dark-09-'),
  },
  {
    title: '团队工作流',
    day: expandedAsset('media-generation-12-'),
    night: expandedAsset('media-generation-i14-dark-12-'),
  },
]

export const islandSeasons = [
  { title: '春', asset: expandedAsset('media-generation-i15-spring-') },
  { title: '夏', asset: expandedAsset('media-generation-i15-summer-') },
  { title: '秋', asset: expandedAsset('media-generation-i15-autumn-') },
  { title: '冬', asset: expandedAsset('media-generation-i15-winter-') },
]

function video(id: string, title: string, note?: string) {
  const prefix = id.toLowerCase().replace('-', '') + '-'
  const asset = expandedAsset(id === 'V-04' ? 'v04-workflow-node-lighting-loop.mp4' : prefix)
  return { id, title, asset, note }
}

export const motionPosterVideos = [
  video('V-05', '动态海报呼吸'),
  video('V-11', '昼夜转换'),
  video('V-12', '四季流转'),
  video('V-13', '机器人协作故事', '30 秒完整版，段间为硬切。'),
]

export const videoGroups = [
  {
    id: 'core',
    title: '核心动态',
    videos: [
      video('V-01', '首页卡片墙循环'),
      video('V-02', '场景搭建图层'),
      video('V-03', '模块世界搭建'),
      video('V-04', '工作流节点点亮'),
      motionPosterVideos[0],
      video('V-06', '16 场景拼装'),
    ],
  },
  {
    id: 's',
    title: 'S 级动态',
    videos: [
      video('V-07', '品牌片头'),
      video('V-09', '产品演示'),
      video('V-10', '视差长卷', '约 20 MB，点击加载。画面上方无留白。'),
      video('V-08a', '竖屏场景搭建', '结尾机器人比例偏大，循环处有跳切。'),
      video('V-08b', '竖屏工作流', '含 Platform 1–4 标签，结尾转淡。'),
      video('V-08c', '竖屏动态海报'),
    ],
  },
  {
    id: 'a',
    title: 'A 级动态',
    videos: [...motionPosterVideos.slice(1), video('V-14', '加载循环', '循环接缝有轻微呼吸感。')],
  },
  {
    id: 'experiments',
    title: 'B 级动态实验',
    videos: [
      video('V-15', '实验 · 伪 3D 环绕', '环绕时主体有形变。'),
      video('V-16', '实验 · 动态贴纸', '机器人腿部形变为靴子造型。'),
    ],
  },
]

export const robotEpisodes = [
  video('V-13a', '上集 · 开始搭建'),
  video('V-13b', '中集 · 模块协作', '呈现 3D 玩具房质感，基座变为绿色。'),
  video('V-13c', '下集 · 完成场景'),
]
