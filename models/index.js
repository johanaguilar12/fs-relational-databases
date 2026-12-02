const Blog = require('./blog')

const syncModels = async () => {
  await Blog.sync()
}

module.exports = {
  Blog,
  syncModels
}
