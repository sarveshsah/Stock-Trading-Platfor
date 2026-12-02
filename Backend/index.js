if(process.env.NODE_ENV !="production"){
    require("dotenv").config();
}
const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const mongoose = require("mongoose");
const bodyParser = require('body-parser');
const cors = require('cors');
const DbUrl = process.env.MONGO_URI
const { userVerification } = require("./middleware.js/AuthMiddleware");
const authRoute = require("./routes/AuthRoute");
const {HoldingModel} = require('./model/Holdingmodel');
const {PositionModel} = require('./model/Positionmodel');
const {Ordermodel} = require('./model/Ordermodel');

app.use(bodyParser.json())
const cookieParser = require("cookie-parser");
const allowedOrigins = [
  "https://stock-trading-frontend-vxlm.onrender.com",
  "https://stock-trading-dashboard-vbw6.onrender.com",
  process.env.FRONTEND_ORIGIN,
  process.env.DASHBOARD_ORIGIN,
].filter(Boolean);
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE",'OPTIONS'],
    credentials: true,
  })
);
app.use(cookieParser());
app.use("/", authRoute);
app.use(express.json());
app.get('/addHolding',async(req,res)=>{
      let tempHoldings = [
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
];
tempHoldings.forEach((item) =>{
  let newHolding = new HoldingModel({
      name: item.name,
      qty: item.qty,
      avg: item.avg,
      price: item.price,
      net: item.net,
      day: item.day,
  })
  newHolding.save();
});
res.send("Done!");
});
app.get('/addPositions',async (req,res)=>{
       let tempPositions = [
         {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
       ];
tempPositions.forEach((item)=>{
    let newPosition = new PositionModel({
    product: item.product,
    name: item.name,
    qty: item.qty,
    avg: item.avg,
    price: item.price,
    net: item.net,
    day: item.day,
    isLoss: item.isLoss,
  })
  newPosition.save();
});
res.send("Done!")
});

app.get('/allHoldings',async(req,res)=>{
    let allHoldings = await HoldingModel.find({});
    res.json(allHoldings);
});
app.get('/allPositions',async(req,res)=>{
    let allPositions = await PositionModel.find({});
    res.json(allPositions);
});
// Auth-Protected Route
app.post("/verify", userVerification, (req, res) => {
  res.json({
    status: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      username: req.user.username
    }
  });
});
// Orders API
app.get("/getOrders", async (req, res) => {
  const result = await Ordermodel.find({});
  res.json(result);
});

// Create New Order (BUY / SELL)
app.post("/newOrder", async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const quantity = Number(qty);
    const orderPrice = Number(price);

    if (
      typeof name !== "string" ||
      !name.trim() ||
      !Number.isFinite(quantity) ||
      quantity <= 0 ||
      !Number.isFinite(orderPrice) ||
      orderPrice <= 0 ||
      !["BUY", "SELL"].includes(mode)
    ) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    const stockName = name.trim();
    let holding = await HoldingModel.findOne({ name: stockName });

    if (mode === "BUY") {
      if (holding) {
        const totalQty = holding.qty + quantity;
        const totalCost = (holding.avg * holding.qty) + (orderPrice * quantity);
        holding.avg = totalCost / totalQty;
        holding.qty = totalQty;
      } else {
        holding = new HoldingModel({
          name: stockName,
          qty: quantity,
          avg: orderPrice,
          price: orderPrice,
          net: "+0.00%",
          day: "+0.00%",
        });
      }
      await holding.save();
    } else if (mode === "SELL") {
      if (!holding || holding.qty < quantity) {
        return res.status(400).json({ message: "Not enough stock to sell." });
      }

      holding.qty -= quantity;
      if (holding.qty === 0) {
        await HoldingModel.deleteOne({ name: stockName });
      } else {
        await holding.save();
      }
    }

    await Ordermodel.create({
      name: stockName,
      qty: quantity,
      price: orderPrice,
      mode,
    });

    res.status(201).json({ message: "Order placed and holdings updated" });
  } catch (err) {
    console.error("Error in /newOrder:", err.message);
    res.status(500).send("Internal server error");
  }
});

async function main(){
    try{
        if (!DbUrl) {
            throw new Error("MONGO_URI is not configured");
        }
        await mongoose.connect(DbUrl);
        console.log("DB connected successfully");
        app.listen(port, () => {
            console.log(`Listening on port ${port}`);
        });
    }catch(e){
        console.error("Database connection failed:", e);
        process.exitCode = 1;
    }
};
main();