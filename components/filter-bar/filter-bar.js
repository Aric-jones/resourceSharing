Component({
  properties: {
    filters: {
      type: Array,
      value: []
    },
    active: {
      type: String,
      value: ''
    }
  },

  methods: {
    onTap(e) {
      const value = e.currentTarget.dataset.value
      this.triggerEvent('change', { value })
    }
  }
})
