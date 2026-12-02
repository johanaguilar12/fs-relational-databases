const Sequelize = require('sequelize')
const { DATABASE_URL } = require('./config')

const isLocalDb =
  !DATABASE_URL || /localhost|127\.0\.0\.1|sslmode=disable/.test(DATABASE_URL)

const sequelize = new Sequelize(DATABASE_URL, {
  dialectOptions: isLocalDb
    ? {}
    : {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
})

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    console.log('connected to the database')
  } catch (err) {
    console.log('failed to connect to the database', err)
    return process.exit(1)
  }

  return null
}

module.exports = { connectToDatabase, sequelize }
