const { mockJobs } = require('../../data/mock')
const storage = require('../../utils/storage')
const { isExpired } = require('../../utils/util')

Page({
  data: {
    favCount: 0,
    totalJobs: 0,
    expiredJobs: 0
  },

  onShow() {
    const favIds = storage.getFavorites()
    const expired = mockJobs.filter(j => isExpired(j.deadline)).length

    this.setData({
      favCount: favIds.length,
      totalJobs: mockJobs.length,
      expiredJobs: expired
    })
  },

  goToFavorite() {
    wx.switchTab({ url: '/pages/favorite/favorite' })
  },

  onFeedback() {
    wx.showModal({
      title: '意见反馈',
      content: '如果你有好的建议或发现数据问题，欢迎联系我们！',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onShare() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  onAbout() {
    wx.showModal({
      title: '关于校招资源站',
      content: '汇聚春招秋招最新校园招聘信息，帮助应届生高效求职。\n\n数据来源：公开招聘信息整理\n版本：v1.0.0',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onShareAppMessage() {
    return {
      title: '校招资源站 - 最新春招秋招信息汇总',
      path: '/pages/index/index'
    }
  }
})
