import '../Css/Hero.css';
import { Link } from "react-router-dom";
function Hero() {
    return (
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src="public/media/images/homeHero.png" alt="Hero Image" className='mb-5'/>
                <h1 className='mt-5'>Invest in everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <Link className='Hero-button p-1 btn sm-4' to="/Signup" >Sign up for free</Link>
            </div>
            </div>
    );
}

export default Hero;