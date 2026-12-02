
export default function Hero(){
    return(
        <div className="container">
           <div className="row ">
             <div className="col-md-6 col-lg-12 text-center mt-5 mb-5">
                 <h1>Charges</h1>
                 <p className="text-muted" style={{fontSize:"22px"}}>List of all charges and taxes</p>
             </div>
              <div className="col-md-6 col-lg-12 text-center">
                <div className="row" >
                 <div className="col-md-12 col-lg-4">
                    <img src="public/media/Images/pricing0.svg" alt="" style={{height:"10rem"}}/>
                    <h1>Free equity delivery</h1>
                    <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                 </div>
                  <div className="col-md-12 col-lg-4">
               <img src="public/media/Images/intradayTrades.svg" alt=""style={{height:"10rem"}} />
               <h1>Intraday and F&O trades</h1>
                <p className="text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                  </div>
                   <div className="col-md-12 col-lg-4">
               <img src="public/media/Images/pricing0.svg" alt=""style={{height:"10rem"}} />
                <h1>Free direct MF</h1>
                <p className="text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                   </div>
                   </div>
             </div>
           </div>
        </div>
    )
}