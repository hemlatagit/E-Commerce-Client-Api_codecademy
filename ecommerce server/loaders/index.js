const expressLoader = require('./express');
const passportLoader = require('./passport');

module.exports = async (app) => {
  await expressLoader(app);
  console.log('Express and Sessions loaded');

  await passportLoader(app);
  console.log(' Express and Sessions loaded');
};