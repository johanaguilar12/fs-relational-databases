const Blog = require('./blog')
const User = require('./user')

const syncModels = async () => {
  await User.sync()
  await Blog.sync()
}

module.exports = {
  Blog,
  User,
  syncModels
}
