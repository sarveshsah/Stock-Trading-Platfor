import React from 'react'
import '../Css/Stats.css'

function Awards() {
  return (
    <div className='container mb-3'>
      <div className='row  '>
        <div className=' col-md-12 col-lg-5 '>
          <h2 className='fs-2 mb-5'>Trust with confidence</h2>
          <h3 className='fs-4'>Customer-first always</h3>
          <p className='mb-5 text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
          <h3 className='fs-4'>No spam or gimmicks</h3>
          <p className='mb-5 text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
          <h3 className='fs-4'>The Zerodha universe</h3>
          <p className='mb-5 text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
          <h3 className='fs-4'>Do better with money</h3>
          <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
        <div className=' col-md-12 col-lg-7 text-center'>
          <a href="">
            <img src="public/media/images/ecosystem.png" className="ecosystem-Img" alt="ecosystem.png" />
          </a>
          
            <div className='text-center'>
              <a  className='products'href="">Explore our products
                <i class="fa-solid fa-arrow-right"></i>
              </a>
             </div>
            <div className='text-center'>
              <a className=' kit-demo' href="">Try Kite demo
                  <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
        </div>
      </div>
      <div className='row'>
        <div className='col-12 text-center'>
        <img src="public/media/images/press-logos.png" alt="press-logo.png" className='Press-logo-Img' />
        </div>
      </div>
    </div>
  );
} 
export default Awards;