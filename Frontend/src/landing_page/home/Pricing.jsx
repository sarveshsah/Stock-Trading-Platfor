import React from 'react'
import '../Css/Pricing.css'
function Pricing() {
  return (<>
    <div className='container'>
      <div className='row p-5 '>
        <div className='col-md-12 col-lg-3'>
          <h1 className='mt-5 fs-2 '>Unbeatable pricing</h1>
          <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <a className='products' href="">Explore our products
            <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className='col-md-12 col-lg-6 pricing0'>
          <img src="public/media/images/pricing0.svg" alt="Pricing0Image" />
          <p>Free account
            opening</p>
        </div>
        <div className='col-md-12 col-lg-6 equity'>
          <img src="public/media/images/pricingEquity.svg" alt="" />
          <p>Free equity delivery
            and direct mutual funds</p>
        </div>
        <div className='col-md-12 col-lg-6 trades'>
          <img src="public/media/images/intradayTrades.svg" alt="" />
          <p>Intraday and
            F&O</p>
        </div>
      </div>
    </div>
  </>);
}

export default Pricing;