const { mockJobs } = require('../../data/mock')
const storage = require('../../utils/storage')

Page({
  data: {
    favJobs: []
  },

  onShow() {
    this.loadFavorites()
  },

  loadFavorites() {
    const favIds = storage.getFavorites()
    const favJobs = favIds
      .map(id => mockJobs.find(j => j.id === id))
      .filter(Boolean)

    this.setData({ favJobs })
  },

  onFavChange() {
    this.loadFavorites()
  }
})
