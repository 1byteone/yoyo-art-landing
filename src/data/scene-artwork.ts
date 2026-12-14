import { expandedAsset } from './expanded-assets'
import { yoyoAssets } from './yoyo-assets'

// The expanded pack contains new compositions of the original subjects.
const descriptions: Record<string, string> = {
  '01': '起重机将紫色模块吊到正在搭建的阶梯工坊上。',
  '02': '大屏、工具面板和创作设备围绕一座模块工作台展开。',
  '03': '机械臂和实验设备围绕圆形操作台排列。',
  '04': '紫色楼群和林荫步道围合成等距校园。',
  '05': '多组共创席位分布在弧形顶棚下。',
  '06': '紫色书架围绕一本展开的巨型图书。',
  '07': '中心服务节点通过放射状链路连接外围平台。',
  '08': '共享屏幕和终端围绕圆形协作空间排列。',
  '09': '色块、画布和样品台组成等距设计室。',
  '10': '多块开发面板在紫色阶梯工作台上展开。',
  '11': '灯光和弧形屏幕围合成一座交互展示舞台。',
  '12': '多个任务平台通过连续的模块路径彼此连接。',
  '13': '阶梯观测塔周围悬浮着数据图表。',
  '14': '一组机器人围绕积木装置协同作业。',
  '15': '紫色和青柠色建筑散落在水岸平台上。',
  '16': '模块地球被轨道和悬浮的代码面板环绕。',
}

export const sceneArtwork = yoyoAssets.map((original) => {
  const number = original.id.slice(-2)
  const hd = expandedAsset('media-generation-' + number + '-')
  const [width, height] = hd.dimensions.split(' × ').map(Number)
  return {
    id: original.id,
    title: original.title,
    category: original.category,
    usage: original.usage,
    content: descriptions[number],
    original,
    packId: hd.id,
    path: hd.path,
    width,
    height,
    card: '/assets/scene-cards/' + number + '.webp',
  }
})
