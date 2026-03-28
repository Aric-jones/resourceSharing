const { getCategoryTagClass, getRecruitTypeTagClass, formatDate, isExpired } = require('../../utils/util')
const storage = require('../../utils/storage')

Component({
  properties: {
    job: {
      type: Object,
      value: {}
    }
  },

  data: {
    isFav: false,
    categoryClass: '',
    recruitTypeClass: '',
    deadlineText: '',
    isExpired: false
  },

  lifetimes: {
    attached() {
      this.refreshData()
    }
  },

  observers: {
    'job'(val) {
      if (val && val.id) {
        this.refreshData()
      }
    }
  },

  methods: {
    refreshData() {
      const job = this.properties.job
      if (!job || !job.id) return
      this.setData({
        isFav: storage.isFavorite(job.id),
        categoryClass: getCategoryTagClass(job.category),
        recruitTypeClass: getRecruitTypeTagClass(job.recruitType),
        deadlineText: formatDate(job.deadline),
        isExpired: isExpired(job.deadline)
      })
    },

    onTapCard() {
      const id = this.properties.job.id
      wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
    },

    onTapFav() {
      const job = this.properties.job
      const nowFav = storage.toggleFavorite(job.id)
      this.setData({ isFav: nowFav })

      wx.showToast({
        title: nowFav ? '已收藏' : '已取消',
        icon: 'none',
        duration: 1000
      })

      this.triggerEvent('favchange', { id: job.id, isFav: nowFav })
    }
  }
})
