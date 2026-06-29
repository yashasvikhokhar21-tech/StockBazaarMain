const {Schema} = require("mongoose");

const OrdersSchema = new Schema({
    name: { type: String, required: true },
    qty: { type: Number, required: true, default: 0 },
    price: { type: Number, required: true },
    percent: { type: String, required: true },
    mode: { type: String, required: true },
});

module.exports = {OrdersSchema};