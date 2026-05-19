// pages/result/result.js
const app = getApp()
const calculator = require('../../utils/calculator')

Page({
  data: {
    result: null,
    totalPeople: 0,
    // 用于联动调整的本地副本
    meatDishes: 0,
    vegDishes: 0,
    hardDishes: 0,
    soupDishes: 0,
    desserts: 0,
    friedDishes: 0,
    coldDishes: 0
  },

  onLoad() {
    const { inputData, dishResult } = app.globalData
    if (!dishResult) {
      wx.navigateBack()
      return
    }

    this.setData({
      result: dishResult,
      totalPeople: inputData.totalPeople,
      meatDishes: dishResult.meatDishes,
      vegDishes: dishResult.vegDishes,
      hardDishes: dishResult.hardDishes,
      soupDishes: dishResult.soupDishes,
      desserts: dishResult.desserts,
      friedDishes: dishResult.friedDishes,
      coldDishes: dishResult.coldDishes
    })
  },

  // 联动调整：荤菜 +1，素菜 -1
  onMeatChange(e) {
    const delta = e.detail.delta
    let { meatDishes, vegDishes } = this.data
    if (delta > 0 && vegDishes > 0) {
      meatDishes += 1
      vegDishes -= 1
      this.setData({ meatDishes, vegDishes })
    } else if (delta < 0 && meatDishes > 1) {
      meatDishes -= 1
      vegDishes += 1
      this.setData({ meatDishes, vegDishes })
    }
  },

  onVegChange(e) {
    const delta = e.detail.delta
    let { meatDishes, vegDishes } = this.data
    if (delta > 0 && meatDishes > 1) {
      vegDishes += 1
      meatDishes -= 1
      this.setData({ vegDishes, meatDishes })
    } else if (delta < 0 && vegDishes > 0) {
      vegDishes -= 1
      meatDishes += 1
      this.setData({ vegDishes, meatDishes })
    }
  },

  onHardChange(e) {
    const delta = e.detail.delta
    let { hardDishes, meatDishes } = this.data
    if (delta > 0) {
      hardDishes = Math.min(hardDishes + 1, meatDishes)
      this.setData({ hardDishes })
    } else if (delta < 0 && hardDishes > 0) {
      hardDishes -= 1
      this.setData({ hardDishes })
    }
  },

  onSoupChange(e) {
    const delta = e.detail.delta
    let { soupDishes } = this.data
    if (delta > 0) {
      soupDishes += 1
      this.setData({ soupDishes })
    } else if (delta < 0 && soupDishes > 0) {
      soupDishes -= 1
      this.setData({ soupDishes })
    }
  },

  onDessertChange(e) {
    const delta = e.detail.delta
    let { desserts } = this.data
    if (delta > 0) {
      desserts += 1
      this.setData({ desserts })
    } else if (delta < 0 && desserts > 0) {
      desserts -= 1
      this.setData({ desserts })
    }
  },

  onFriedChange(e) {
    const delta = e.detail.delta
    let { friedDishes } = this.data
    if (delta > 0) {
      friedDishes += 1
      this.setData({ friedDishes })
    } else if (delta < 0 && friedDishes > 0) {
      friedDishes -= 1
      this.setData({ friedDishes })
    }
  },

  onColdChange(e) {
    const delta = e.detail.delta
    let { coldDishes } = this.data
    if (delta > 0) {
      coldDishes += 1
      this.setData({ coldDishes })
    } else if (delta < 0 && coldDishes > 0) {
      coldDishes -= 1
      this.setData({ coldDishes })
    }
  },

  onConfirm() {
    // 保存用户调整后的结果
    const result = {
      ...this.data.result,
      meatDishes: this.data.meatDishes,
      vegDishes: this.data.vegDishes,
      hardDishes: this.data.hardDishes,
      soupDishes: this.data.soupDishes,
      desserts: this.data.desserts,
      friedDishes: this.data.friedDishes,
      coldDishes: this.data.coldDishes
    }
    app.globalData.dishResult = result
    wx.navigateTo({ url: '/pages/confirm/confirm' })
  },

  onRecalculate() {
    wx.navigateBack()
  }
})
