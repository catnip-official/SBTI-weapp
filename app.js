const { THEMES, CURRENT_THEME_INDEX } = require('./utils/theme.js')

App({
  globalData: {
    testSession: null,
    result: null,
    theme: THEMES[CURRENT_THEME_INDEX]
  },

  applyTheme(pageInstance) {
    const theme = this.globalData.theme;
    const themeStyle = `
      --bg-color: ${theme.bg};
      --card-bg: ${theme.cardBg};
      --primary-color: ${theme.primary};
      --primary-text: ${theme.primaryText};
      --text-main: ${theme.textMain};
      --text-sub: ${theme.textSub};
      --border-color: ${theme.border};
      --option-bg: ${theme.optionBg};
      --option-selected-bg: ${theme.selectedBg};
      background-color: ${theme.bg};
    `;
    
    // 将 CSS 变量注入到页面的 page-meta 中
    pageInstance.setData({ themeStyle });
    
    // 动态修改原生导航栏的颜色，使其与背景色无缝融合
    wx.setNavigationBarColor({
      frontColor: '#000000', // 浅色背景统一用黑色状态栏文字
      backgroundColor: theme.bg,
      animation: { duration: 200, timingFunc: 'easeIn' }
    });
  }
})