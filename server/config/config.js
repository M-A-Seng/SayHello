require("dotenv").config();

if (!process.env.MONGODB_URL) {
    throw new Error('DB url not found.');
}

module.exports = {
  appenv: process.env.APP_ENV ?? 'prod',
  port: process.env.PORT ?? '3000',
  mongodb_url: process.env.MONGODB_URL,
};