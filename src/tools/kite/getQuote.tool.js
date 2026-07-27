const kite = require("./kite.client");

exports.execute = async(symbol)=>{

    const quote = await kite.getQuote([
        `NSE:${symbol}`
    ]);

    return{

    symbol,

    price:quote.last_price,

    open:quote.ohlc.open,

    high:quote.ohlc.high,

    low:quote.ohlc.low,

    close:quote.ohlc.close,

    volume:quote.volume

};
};