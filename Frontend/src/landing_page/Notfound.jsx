import { Link } from "react-router-dom";

function Notfound() {
    return (<>
      <div className='container'>
        <div className='row'>
            <div className='col-12 text-center p-5'>
               <h1>404</h1>
               <p>Kiaan couldn’t find that page We couldn’t find the page you were looking for. Visit <Link to="/">Zerodha’s home page</Link></p>
            </div>
        </div>
      </div>
      
    </>);
}

export default Notfound ;