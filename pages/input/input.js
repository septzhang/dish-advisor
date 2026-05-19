// pages/input/input.js
const app = getApp()

Page({
  data: {
    totalPeople: 4,
    females: 0,
    children: 0,
    elders: 0,
    isDrinking: false,
    sceneTitle: '',
    sceneIcon: ''
  },

  onLoad() {
    const { scene, sceneLabels } = app.globalData
    const label = sceneLabels[scene] || sceneLabels.personal
    this.setData({
      sceneTitle: label.title,
      sceneIcon: label.icon
    })
  },

  onTotalChange(e) {
    const val = e.detail.value
    this.setData({ totalPeople: val })
  },

  onFemaleChange(e) {
    const val = e.detail.value
    const max = this.data.totalPeople
    this.setData({ females: Math.min(val, max) })
  },

  onChildrenChange(e) {
    const val = e.detail.value
    this.setData({ children: val })
  },

  onEldersChange(e) {
    const val = e.detail.value
    this.setData({ elders: val })
  },

  onDrinkingChange(e) {
    this.setData({ isDrinking: e.detail.value })
  },

  onGenerate() {
    const { totalPeople, females, children, elders, isDrinking } = this.data

    if (totalPeople < 1) {
      wx.showToast({ title: '人数至少为1', icon: 'none' })
      return
    }

    if (females > totalPeople) {
      wx.showToast({ title: '女生数不能超过总人数', icon: 'none' })
      return
    }

    // 保存输入数据
    const inputData = {
      totalPeople,
      females,
      children,
      elders,
      isDrinking,
      scene: app.globalData.inputData.scene
    }
    app.globalData.inputData = inputData

    // 计算结果并保存
    const calculator = require('../../utils/calculator')
    const result = calculator.calculate(inputData)
    app.globalData.dishResult = result

    wx.navigateTo({ url: '/pages/result/result' })
  },

  onBack() {
    wx.navigateBack()
  }
})
