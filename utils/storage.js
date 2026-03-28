const FAV_KEY = 'favorites'

function getFavorites() {
  return wx.getStorageSync(FAV_KEY) || []
}

function isFavorite(id) {
  const favs = getFavorites()
  return favs.includes(id)
}

function toggleFavorite(id) {
  let favs = getFavorites()
  const index = favs.indexOf(id)
  if (index > -1) {
    favs.splice(index, 1)
  } else {
    favs.unshift(id)
  }
  wx.setStorageSync(FAV_KEY, favs)
  return index === -1
}

function clearFavorites() {
  wx.setStorageSync(FAV_KEY, [])
}

module.exports = {
  getFavorites,
  isFavorite,
  toggleFavorite,
  clearFavorites
}
