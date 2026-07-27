const { KiteConnect } = require("kiteconnect");

const kiteConfig = require("../../config/kite.config");

const kite = new KiteConnect({
    api_key: kiteConfig.API_KEY
});

kite.setAccessToken(kiteConfig.ACCESS_TOKEN);

module.exports = kite;