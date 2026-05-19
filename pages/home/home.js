// pages/home/home.js
const app = getApp()

Page({
  data: {
    scenes: [
      { key: 'personal', icon: '👤', title: '个人请客', desc: '小聚轻松点', color: '#FF6B35' },
      { key: 'organizer', icon: '🏢', title: '组织聚会', desc: '众口也能调', color: '#4CAF50' },
      { key: 'restaurant', icon: '🍽️', title: '餐厅推荐', desc: '专业来帮忙', color: '#2196F3' }
    ]
  },

  onLoad() {},

  onSceneSelect(e) {
    const scene = e.currentTarget.dataset.scene
    app.globalData.inputData.scene = scene
    wx.navigateTo({ url: '/pages/input/input' })
  },

  onShowRules() {
    wx.showModal({
      title: '🍽️ 如何成为会点菜的人',
      content: '① 菜品数量 ≥ 人数×1.5\n② 荤菜≤人数，剩下点素菜\n   女生多→加甜品  小孩多→加油炸  老人多→加素菜\n③ 每4人加1个硬菜（含在荤菜内）\n④ 每4人加1个汤菜\n⑤ 鸡鸭牛羊鱼虾内脏可以缺，但尽量不重复\n⑥ 拿不准口味时，红烧肉/爆炒腰花/海鲜慎点\n⑦ 奔着喝酒去→多点凉菜',
      showCancel: false,
      confirmText: '知道了'
    })
  }
})
