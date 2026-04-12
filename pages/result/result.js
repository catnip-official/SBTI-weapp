const { getDimensions, getTypeImage, createTestSession } = require('../../utils/testLogic.js')

Page({
  data: {
    result: null,
    finalType: {},
    typeImage: '',
    dimensions: [],
    funNote: '',
    authorOpen: false
  },

  onShow() {
    getApp().applyTheme(this)
    const app = getApp()
    const result = app.globalData.result
    if (!result) {
      wx.redirectTo({ url: '/pages/index/index' })
      return
    }
    const finalType = result.finalType || {}
    const typeImage = getTypeImage(finalType.code) || ''
    const dimensions = getDimensions(result)
    const funNote = result.special
      ? '本测试仅供娱乐。隐藏人格和傻乐兜底都属于作者故意埋的损招，请勿把它当成医学、心理学、相学、命理学或灵异学依据。'
      : '本测试仅供娱乐，别拿它当诊断、面试、相亲、分手、招魂、算命或人生判决书。你可以笑，但别太当真。'

    this.setData({
      result,
      finalType,
      typeImage,
      dimensions,
      funNote
    })
  },

  toggleAuthor() {
    this.setData({ authorOpen: !this.data.authorOpen })
  },

  handleRestart() {
    const app = getApp()
    // 重新生成一份全新的测试数据并清空当前结果
    app.globalData.testSession = createTestSession(false)
    app.globalData.result = null
    
    // 使用 reLaunch 清理页面栈，避免用户按返回键时出现混乱
    wx.reLaunch({ url: '/pages/test/test' })
  },

  goHome() {
    const app = getApp()
    // 清空所有测试相关的全局数据
    app.globalData.testSession = null
    app.globalData.result = null
    
    // 使用 reLaunch 回到首页并清空页面栈
    wx.reLaunch({ url: '/pages/index/index' })
  }
})
