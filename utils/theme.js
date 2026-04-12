/*
 * @Author: lee_124
 * @Date: 2026-04-12 12:07:02
 * @LastEditTime: 2026-04-12 12:35:46
 * @LastEditors: lee_124
 * @Description: 
 * @FilePath: /ssss/sbti-weapp/utils/theme.js
 */
const THEMES = [
  // 🔵 蓝系 (Blue)
  { name: '☁️ 天空蓝', bg: '#F2F8FF', cardBg: '#FFFFFF', primary: '#8ECAE6', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#D0EBFF', optionBg: '#FFFFFF', selectedBg: '#E8F4FF' },
  { name: '🍼 婴儿蓝', bg: '#F0FAFF', cardBg: '#FFFFFF', primary: '#A5D8FF', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#D0EBFF', optionBg: '#FFFFFF', selectedBg: '#E7F5FF' },
  { name: '🌧️ 雾霾蓝', bg: '#F0F4F8', cardBg: '#FFFFFF', primary: '#829AB1', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#D9E2EC', optionBg: '#FFFFFF', selectedBg: '#E8EEF3' },

  // 🧊 青系 (Cyan/Teal)
  { name: '🧊 冰川青', bg: '#F4F7F9', cardBg: '#FFFFFF', primary: '#B5C4D3', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#D5DFE8', optionBg: '#FFFFFF', selectedBg: '#FAFCFD' },
  { name: '🌊 浅海绿', bg: '#E3FAFC', cardBg: '#FFFFFF', primary: '#66D9E8', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#C5F6FA', optionBg: '#FFFFFF', selectedBg: '#F0FCFD' },
  { name: '🍬 薄荷青', bg: '#E6FCF5', cardBg: '#FFFFFF', primary: '#63E6BE', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#C3FAE8', optionBg: '#FFFFFF', selectedBg: '#F0FDF8' },

  // 🍃 绿系 (Green)
  { name: '🍵 抹茶白', bg: '#F3F9F5', cardBg: '#FFFFFF', primary: '#A9D1B5', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#D3E4D9', optionBg: '#FFFFFF', selectedBg: '#EBF4ED' },
  { name: '🍃 淡草绿', bg: '#F4FCE3', cardBg: '#FFFFFF', primary: '#B2F252', primaryText: '#333333', textMain: '#333333', textSub: '#999999', border: '#D8F5A2', optionBg: '#FFFFFF', selectedBg: '#F8FDEB' },
  { name: '🥑 牛油果', bg: '#F9FBE7', cardBg: '#FFFFFF', primary: '#C0EB75', primaryText: '#333333', textMain: '#333333', textSub: '#999999', border: '#E9FAC8', optionBg: '#FFFFFF', selectedBg: '#F4FCE3' },
  { name: '🌲 苍绿淡', bg: '#F1F3F1', cardBg: '#FFFFFF', primary: '#8E9E90', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#D1D9D3', optionBg: '#FFFFFF', selectedBg: '#E8ECE9' },

  // 🌕 黄系 (Yellow)
  { name: '🧀 芝士黄', bg: '#FFF9DB', cardBg: '#FFFFFF', primary: '#FFEC99', primaryText: '#333333', textMain: '#333333', textSub: '#999999', border: '#FFF3BF', optionBg: '#FFFFFF', selectedBg: '#FFFDF0' },
  { name: '🍋 柠檬淡', bg: '#FEFBE8', cardBg: '#FFFFFF', primary: '#FCE081', primaryText: '#333333', textMain: '#333333', textSub: '#999999', border: '#FEF0B3', optionBg: '#FFFFFF', selectedBg: '#FEFDF4' },
  { name: '🥭 浅芒黄', bg: '#FFF4E6', cardBg: '#FFFFFF', primary: '#FFC078', primaryText: '#333333', textMain: '#333333', textSub: '#999999', border: '#FFE8CC', optionBg: '#FFFFFF', selectedBg: '#FFF9F0' },

  // 🍊 橙系 (Orange)
  { name: '🍊 奶油橘', bg: '#FFF0E6', cardBg: '#FFFFFF', primary: '#FFA94D', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#FFD8A8', optionBg: '#FFFFFF', selectedBg: '#FFF5EB' },
  { name: '🪸 浅珊瑚', bg: '#FFF0ED', cardBg: '#FFFFFF', primary: '#FFC0A3', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#FFD8C9', optionBg: '#FFFFFF', selectedBg: '#FFF7F5' },
  { name: '🍅 西柚浅', bg: '#FFF0F0', cardBg: '#FFFFFF', primary: '#FFA8A8', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#FFC9C9', optionBg: '#FFFFFF', selectedBg: '#FFF5F5' },

  // 🌸 粉系 (Pink)
  { name: '🌸 樱花粉', bg: '#FFF0F6', cardBg: '#FFFFFF', primary: '#FCC2D7', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#FFDEEB', optionBg: '#FFFFFF', selectedBg: '#FFF5F8' },
  { name: '🍑 水蜜桃', bg: '#FFF5F5', cardBg: '#FFFFFF', primary: '#FFB3B3', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#FFE3E3', optionBg: '#FFFFFF', selectedBg: '#FFFAFA' },
  { name: '🥀 干枯玫瑰', bg: '#FDF3F5', cardBg: '#FFFFFF', primary: '#E5B3BB', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#F5D0D6', optionBg: '#FFFFFF', selectedBg: '#FAEAEC' },

  // 🔮 紫系 (Purple)
  { name: '🍠 香芋紫', bg: '#F8F0FC', cardBg: '#FFFFFF', primary: '#E599F7', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#F3D9FA', optionBg: '#FFFFFF', selectedBg: '#FCF7FD' },
  { name: '🔮 薰衣草', bg: '#F3F0FF', cardBg: '#FFFFFF', primary: '#D0BFFF', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#E5DBFF', optionBg: '#FFFFFF', selectedBg: '#F8F5FF' },
  { name: '🌫️ 浅灰紫', bg: '#F4F2F5', cardBg: '#FFFFFF', primary: '#C4B5CD', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#DDD6E1', optionBg: '#FFFFFF', selectedBg: '#FAF9FA' },

  // 🧋 棕系 (Brown)
  { name: '🧋 奶茶棕', bg: '#F5F1ED', cardBg: '#FFFFFF', primary: '#D2C3B8', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#E6DDD6', optionBg: '#FFFFFF', selectedBg: '#FAF8F6' },
  { name: '☕️ 焦糖淡', bg: '#FDF8F5', cardBg: '#FFFFFF', primary: '#E6CBA8', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#F5E1C8', optionBg: '#FFFFFF', selectedBg: '#FCF2E8' },
  { name: '🌰 浅栗棕', bg: '#F8F4F0', cardBg: '#FFFFFF', primary: '#D9C8B8', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#EBE0D5', optionBg: '#FFFFFF', selectedBg: '#F5EFEA' },

  // ⚪️ 灰白系 (Grey/Neutral)
  { name: '🌾 燕麦白', bg: '#F8F6F2', cardBg: '#FFFFFF', primary: '#D6CFC4', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#E8E4DC', optionBg: '#FFFFFF', selectedBg: '#FCFBF9' },
  { name: '⚪️ 极简灰', bg: '#F8F9FA', cardBg: '#FFFFFF', primary: '#CED4DA', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#E9ECEF', optionBg: '#FFFFFF', selectedBg: '#FDFDFD' },
  { name: '🐚 珍珠白', bg: '#FDFDFD', cardBg: '#FFFFFF', primary: '#DEE2E6', primaryText: '#333333', textMain: '#333333', textSub: '#999999', border: '#F1F3F5', optionBg: '#FFFFFF', selectedBg: '#F8F9FA' },
  { name: '🕊️ 鸽子灰', bg: '#F1F3F5', cardBg: '#FFFFFF', primary: '#ADB5BD', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#DEE2E6', optionBg: '#FFFFFF', selectedBg: '#F8F9FA' },
  { name: '✨ 玫瑰金', bg: '#FFF5F5', cardBg: '#FFFFFF', primary: '#EAB8B8', primaryText: '#FFFFFF', textMain: '#333333', textSub: '#999999', border: '#FAD4D4', optionBg: '#FFFFFF', selectedBg: '#FFF0F0' }
]

// =========================================================================
// 🎨 只需要修改这里的数字 (0 - 29) 即可一键切换全局配色！（包括顶部导航栏）
// =========================================================================
const CURRENT_THEME_INDEX = 13; // 主题色

module.exports = {
  THEMES,
  CURRENT_THEME_INDEX
}