const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

module.exports = ({ config }) => {
  return {
    ...config,
    extra: {
      weatherApiKey: process.env.WEATHER_API_KEY || '',
      defaultLat: process.env.DEFAULT_LAT || '',
      defaultLon: process.env.DEFAULT_LON || '',
    },
  };
};
