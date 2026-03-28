const categoryTagMap = {
  '互联网': 'tag-internet',
  '金融': 'tag-finance',
  '国企央企': 'tag-state',
  '外企': 'tag-foreign',
  '制造业': 'tag-manufacture'
}

const recruitTypeTagMap = {
  '春招': 'tag-spring',
  '秋招': 'tag-autumn',
  '实习': 'tag-intern',
  '补录': 'tag-supplement'
}

function getCategoryTagClass(category) {
  return categoryTagMap[category] || 'tag-internet'
}

function getRecruitTypeTagClass(type) {
  return recruitTypeTagMap[type] || 'tag-spring'
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const month = (d.getMonth() + 1).toString().padStart(2, '0')
  const day = d.getDate().toString().padStart(2, '0')
  return `${month}-${day}`
}

function isExpired(dateStr) {
  if (!dateStr) return false
  return new Date(dateStr) < new Date()
}

function copyToClipboard(text) {
  return new Promise((resolve, reject) => {
    wx.setClipboardData({
      data: text,
      success: () => resolve(),
      fail: (err) => reject(err)
    })
  })
}

function debounce(fn, delay = 300) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

module.exports = {
  getCategoryTagClass,
  getRecruitTypeTagClass,
  formatDate,
  isExpired,
  copyToClipboard,
  debounce
}
