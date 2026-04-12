const {
  getVisibleQuestions,
  getProgressInfo,
  getQuestionMetaLabel,
  computeResult,
  createTestSession
} = require('../../utils/testLogic.js')

const ADVANCE_MS = 300

Page({
  data: {
    visibleList: [],
    currentQuestion: null,
    currentIndex: 0,
    metaLabel: '',
    total: 0,
    answeredCount: 0,
    percent: 0,
    selectedValue: null,
    isLast: false,
    canGoNext: false,
    optionLetters: ['A', 'B', 'C', 'D'],
    showSubmitModal: false
  },

  _advanceTimer: null,
  _submitting: false,

  onUnload() {
    if (this._advanceTimer) {
      clearTimeout(this._advanceTimer)
      this._advanceTimer = null
    }
  },

  onShow() {
    getApp().applyTheme(this)
    this.syncFromSession()
  },

  syncFromSession() {
    const app = getApp()
    const session = app.globalData.testSession
    if (!session || !session.shuffledQuestions || !session.shuffledQuestions.length) {
      wx.redirectTo({ url: '/pages/index/index' })
      return
    }
    this.applySession(session)
  },

  applySession(session) {
    const visibleList = getVisibleQuestions(session.shuffledQuestions, session.answers)
    let idx = session.currentIndex
    if (idx >= visibleList.length) {
      idx = Math.max(0, visibleList.length - 1)
      session.currentIndex = idx
    }
    const q = visibleList[idx]
    const { total, answeredCount, percent } = getProgressInfo(visibleList, session.answers)
    const selectedValue = q ? session.answers[q.id] : null
    const isLast = idx >= visibleList.length - 1
    const canGoNext = selectedValue !== undefined && selectedValue !== null

    this.setData({
      visibleList,
      currentQuestion: q,
      currentIndex: idx,
      metaLabel: q ? getQuestionMetaLabel(q, session.previewMode) : '',
      total,
      answeredCount,
      percent,
      selectedValue: selectedValue != null ? selectedValue : null,
      isLast,
      canGoNext
    })
  },

  onOptionTap(e) {
    const value = Number(e.currentTarget.dataset.value)
    const app = getApp()
    const session = app.globalData.testSession
    if (!session || !this.data.currentQuestion) return

    const qid = this.data.currentQuestion.id
    session.answers[qid] = value
    app.globalData.testSession = session

    const visibleList = getVisibleQuestions(session.shuffledQuestions, session.answers)
    const { total, answeredCount, percent } = getProgressInfo(visibleList, session.answers)
    const isLast = session.currentIndex >= visibleList.length - 1

    this.setData({
      visibleList,
      total,
      answeredCount,
      percent,
      isLast,
      selectedValue: value,
      canGoNext: true
    })

    if (this._advanceTimer) {
      clearTimeout(this._advanceTimer)
    }
    this._advanceTimer = setTimeout(() => {
      this._advanceTimer = null
      this.advanceOrSubmit()
    }, ADVANCE_MS)
  },

  onNextTap() {
    // 按钮已移除，保留空函数防报错，或直接删除
  },

  onPrevTap() {
    // 按钮已移除，保留空函数防报错，或直接删除
  },

  advanceOrSubmit() {
    if (this._submitting) return
    const app = getApp()
    const session = app.globalData.testSession
    if (!session) return

    const visibleList = getVisibleQuestions(session.shuffledQuestions, session.answers)
    const idx = session.currentIndex

    if (idx + 1 < visibleList.length) {
      session.currentIndex = idx + 1
      app.globalData.testSession = session
      this.applySession(session)
      return
    }

    // 最后一题，弹出确认框
    this.setData({ showSubmitModal: true })
  },

  onModalRestart() {
    this.setData({ showSubmitModal: false })
    const app = getApp()
    app.globalData.testSession = createTestSession(false)
    this.syncFromSession()
  },

  onModalSubmit() {
    if (this._submitting) return
    this._submitting = true
    this.setData({ showSubmitModal: false })
    
    const app = getApp()
    const session = app.globalData.testSession
    const result = computeResult(session.answers)
    app.globalData.result = result
    app.globalData.testSession = null
    wx.redirectTo({ url: '/pages/result/result' })
  },

  goHome() {
    if (this._advanceTimer) {
      clearTimeout(this._advanceTimer)
      this._advanceTimer = null
    }
    const app = getApp()
    app.globalData.testSession = null
    wx.reLaunch({ url: '/pages/index/index' })
  }
})
