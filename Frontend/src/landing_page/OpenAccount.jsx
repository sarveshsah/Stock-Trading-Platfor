import { Link} from 'react-router-dom';
function OpenAccount() {
    return (<>
      <div className='container'>
        <div className='row'>
            <div className='col-12 text-center p-5'>
               <h1>Open a Zerodha account</h1>
               <p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link className='Hero-button p-1 btn sm-4 text-center' to="/Signup">Sign up for free</Link>
            </div>
        </div>
      </div>
      
    </>);
}

export default OpenAccount ;