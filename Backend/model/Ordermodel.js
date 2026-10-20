const {model} = require("mongoose");
const {OrderSchema} = require("../schema/OrderSchema");
const Ordermodel = new model("Order",OrderSchema);
module.exports  = {Ordermodel};