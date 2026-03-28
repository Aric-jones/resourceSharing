const { mockJobs } = require('../../data/mock')
const { debounce } = require('../../utils/util')

Page({
  data: {
    allJobs: [],
    filteredJobs: [],
    keyword: '',
    activeCategory: '全部',
    activeType: '全部',

    categoryFilters: [
      { label: '全部', value: '全部' },
      { label: '互联网', value: '互联网' },
      { label: '金融', value: '金融' },
      { label: '国企央企', value: '国企央企' },
      { label: '外企', value: '外企' },
      { label: '制造业', value: '制造业' }
    ],

    typeFilters: [
      { label: '全部', value: '全部' },
      { label: '春招', value: '春招' },
      { label: '秋招', value: '秋招' },
      { label: '实习', value: '实习' },
      { label: '补录', value: '补录' }
    ]
  },

  onLoad() {
    this.setData({ allJobs: mockJobs })
    this.applyFilters()

    this._debouncedFilter = debounce(() => {
      this.applyFilters()
    }, 300)
  },

  onShow() {
    this.applyFilters()
  },

  onSearchInput(e) {
    this.setData({ keyword: e.detail.value })
    this._debouncedFilter()
  },

  onSearchConfirm() {
    this.applyFilters()
  },

  onClearSearch() {
    this.setData({ keyword: '' })
    this.applyFilters()
  },

  onCategoryChange(e) {
    this.setData({ activeCategory: e.detail.value })
    this.applyFilters()
  },

  onTypeChange(e) {
    this.setData({ activeType: e.detail.value })
    this.applyFilters()
  },

  applyFilters() {
    const { allJobs, keyword, activeCategory, activeType } = this.data
    let result = allJobs

    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase()
      result = result.filter(job =>
        job.company.toLowerCase().includes(kw) ||
        job.position.toLowerCase().includes(kw) ||
        job.location.toLowerCase().includes(kw)
      )
    }

    if (activeCategory !== '全部') {
      result = result.filter(job => job.category === activeCategory)
    }

    if (activeType !== '全部') {
      result = result.filter(job => job.recruitType === activeType)
    }

    this.setData({ filteredJobs: result })
  },

  onFavChange() {
    // job-card handles storage internally
  }
})
