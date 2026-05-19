// components/slider-number/slider-number.js
Component({
  properties: {
    label: { type: String, value: '' },
    value: { type: Number, value: 0 },
    min: { type: Number, value: 0 },
    max: { type: Number, value: 20 },
    unit: { type: String, value: '人' },
    icon: { type: String, value: '👤' }
  },

  data: {
    sliderValue: 0
  },

  observers: {
    'value': function(val) {
      this.setData({ sliderValue: val })
    }
  },

  lifetimes: {
    attached() {
      this.setData({ sliderValue: this.properties.value })
    }
  },

  methods: {
    onSliderChange(e) {
      const val = e.detail.value
      this.setData({ sliderValue: val })
      this.triggerEvent('change', { value: val })
    },

    onMinus() {
      const newVal = Math.max(this.properties.min, this.data.sliderValue - 1)
      this.setData({ sliderValue: newVal })
      this.triggerEvent('change', { value: newVal })
    },

    onPlus() {
      const newVal = Math.min(this.properties.max, this.data.sliderValue + 1)
      this.setData({ sliderValue: newVal })
      this.triggerEvent('change', { value: newVal })
    }
  }
})
