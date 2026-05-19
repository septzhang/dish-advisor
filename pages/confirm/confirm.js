// pages/confirm/confirm.js
const app = getApp()
const calculator = require('../../utils/calculator')

Page({
  data: {
    result: null,
    totalPeople: 0,
    simpleText: '',
    detailText: '',
    currentMode: 'simple', // 'simple' | 'detail'
    displayText: ''
  },

  onLoad() {
    const { inputData, dishResult } = app.globalData
    if (!dishResult) {
      wx.navigateBack()
      return
    }

    const simpleText = calculator.generateSimpleText(dishResult, inputData.totalPeople)
    const detailText = calculator.generateDetailText(dishResult, inputData.totalPeople)

    this.setData({
      result: dishResult,
      totalPeople: inputData.totalPeople,
      simpleText,
      detailText,
      displayText: simpleText,
      currentMode: 'simple'
    })
  },

  onSwitchMode() {
    const newMode = this.data.currentMode === 'simple' ? 'detail' : 'simple'
    this.setData({
      currentMode: newMode,
      displayText: newMode === 'simple' ? this.data.simpleText : this.data.detailText
    })
  },

  onCopy() {
    wx.setClipboardData({
      data: this.data.displayText,
      success: () => {
        wx.showToast({ title: '已复制到剪贴板', icon: 'success' })
      }
    })
  },

  onRecalculate() {
    wx.navigateBack({ delta: 2 })
  }
})
