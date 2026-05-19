// app.js
App({
  onLaunch() {
    console.log('点菜助手启动')
  },
  globalData: {
    // 用户输入数据
    inputData: {
      totalPeople: 4,
      females: 0,
      children: 0,
      elders: 0,
      isDrinking: false,
      scene: 'personal' // personal | organizer | restaurant
    },
    // 计算结果
    dishResult: null,
    // 场景标签
    sceneLabels: {
      personal: { title: '个人请客', icon: '👤', desc: '小聚轻松点' },
      organizer: { title: '组织聚会', icon: '🏢', desc: '众口也能调' },
      restaurant: { title: '餐厅推荐', icon: '🍽️', desc: '专业来帮忙' }
    }
  }
})
