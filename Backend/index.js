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
const {HoldingModel} = require('./model/Holdingmodel');
const {PositionModel} = require('./model/Positionmodel');
const {Ordermodel} = require('./model/Ordermodel');
const { Employeemodel } = require("./model/employeemodel");
app.use(cors());
app.use(bodyParser.json())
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
app.post('/newOrder',async(req,res)=>{
      let newOrder = new Ordermodel({
          name: req.body.name,
          qty: req.body.qty,
          price: req.body.price,
          mode: req.body.mode,
      });
      newOrder.save();
      res.send("Order Saved!");
})

app.post('/signup',(req,res)=>{
  Employeemodel.create(req.body)
  .then(employees =>res.json(employees))
  .catch(err =>res.json(err));
})
async function main(){
    try{
        await mongoose.connect(DbUrl);
        console.log("DB connected sucessfully")
    }catch(e){
        console.error("Database connection failed:",e)
    }
};
main();
app.listen(port,()=>{
   console.log("Listening port 8080:");
});