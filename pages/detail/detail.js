const { mockJobs } = require('../../data/mock')
const { getCategoryTagClass, getRecruitTypeTagClass, isExpired, copyToClipboard } = require('../../utils/util')
const storage = require('../../utils/storage')

Page({
  data: {
    job: null,
    isFav: false,
    isExpired: false,
    categoryClass: '',
    recruitTypeClass: ''
  },

  onLoad(options) {
    const id = parseInt(options.id)
    const job = mockJobs.find(j => j.id === id)

    if (!job) {
      wx.showToast({ title: '职位不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
      return
    }

    this.setData({
      job,
      isFav: storage.isFavorite(id),
      isExpired: isExpired(job.deadline),
      categoryClass: getCategoryTagClass(job.category),
      recruitTypeClass: getRecruitTypeTagClass(job.recruitType)
    })

    wx.setNavigationBarTitle({ title: job.company })
  },

  onToggleFav() {
    const { job } = this.data
    const nowFav = storage.toggleFavorite(job.id)
    this.setData({ isFav: nowFav })

    wx.showToast({
      title: nowFav ? '已收藏' : '已取消收藏',
      icon: 'none',
      duration: 1000
    })
  },

  async onCopyLink() {
    const { job } = this.data
    if (!job.applyLink) {
      wx.showToast({ title: '暂无投递链接', icon: 'none' })
      return
    }

    try {
      await copyToClipboard(job.applyLink)
      wx.showToast({ title: '链接已复制', icon: 'success' })
    } catch {
      wx.showToast({ title: '复制失败', icon: 'none' })
    }
  },

  onShareAppMessage() {
    const { job } = this.data
    return {
      title: `${job.company} - ${job.position}`,
      path: `/pages/detail/detail?id=${job.id}`
    }
  }
})
