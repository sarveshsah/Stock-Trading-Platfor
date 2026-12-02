import { Link } from "react-router-dom"
export default function Hero (){
    return(
       <div className="container">
        <div className="text-center p-3 mt-5 mb-5 border-bottom ">
               <h2>Zerodha Products</h2>
               <h3 className="fs-5 mt-3 text-muted ">Sleek, modern, and intuitive trading platforms</h3>
               <p className ="mt-3">Check out our <Link style={{textDecoration:"none",}} to="/"> investment offerings  <i  class="fa-solid fa-arrow-right"></i> </Link> </p>
            </div>
        </div>
    )
}