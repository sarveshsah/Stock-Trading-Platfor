import '../Css/Team.css';
export default function Team(){
    return(
          <div className="container ">
            <div className="row ">
                <div className=" text-center  mt-5 pt-5 mb-5 ">
                    <h3>People</h3>
                        </div>
                <div className=" container ">
                    <div className=" row  p-5 pb-5 " style={{lineHeight:"1.8", fontSize:"1.2rem"}}>
                <div className="col-md-12 col-lg-6">
                     <img  className ="photo" src="public\media\Images\nithin-kamath.jpg" alt="" />
                     <div className='text-center'>
                     <h5>Nithin Kamath</h5>
                     <p>Founder, CEO</p>
                     </div>
                </div>
                <div className="col-md-12 col-lg-6 mt-5 pt-5">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.

He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).

Playing basketball is his zen.</p>
               </div>
            </div>
            </div>
            </div>
        </div>
    )
}