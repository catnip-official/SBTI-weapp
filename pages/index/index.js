const { createTestSession } = require('../../utils/testLogic.js')

Page({
  onShow() {
    getApp().applyTheme(this)
  },

  handleStart() {
    const app = getApp()
    app.globalData.testSession = createTestSession(false)
    app.globalData.result = null
    wx.navigateTo({ url: '/pages/test/test' })
  }
})