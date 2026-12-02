import React from 'react'
function Education () {
    return (
        <>
         <div className='container'>
           <div className='row '>
              <div className='col-md-12 col-lg-6 mb-5'>
               <a href="#">
                <img src="public/media/images/education.svg" alt="vardity image" />
                </a>
              </div>
              <div className='col-md-12 col-lg-6 mb-5'>
                 <h1>Free and open market education</h1>
                 <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                 <a href="">Versity
                    <i class="fa-solid fa-arrow-right"></i>
                 </a>
                  <br /><br />
                 <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                 <a href="">TradingQ&A
                    <i class="fa-solid fa-arrow-right"></i>
                 </a>
              </div>
           </div>
         </div>
        </>
    );
}

export default Education ;