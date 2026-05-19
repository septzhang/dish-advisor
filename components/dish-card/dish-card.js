// components/dish-card/dish-card.js
Component({
  properties: {
    emoji: { type: String, value: '🥩' },
    label: { type: String, value: '' },
    count: { type: Number, value: 0 },
    minCount: { type: Number, value: 0 },
    color: { type: String, value: '#FF6B35' },
    bgColor: { type: String, value: '#FFF3E0' }
  },

  methods: {
    onMinus() {
      if (this.properties.count <= this.properties.minCount) return
      this.triggerEvent('change', { delta: -1 })
    },

    onPlus() {
      this.triggerEvent('change', { delta: +1 })
    }
  }
})
