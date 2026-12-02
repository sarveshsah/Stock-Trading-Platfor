import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../Css/signup.css';
import axios from 'axios';
 import { ToastContainer, toast } from "react-toastify";
export default function Signup  () {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });
  const { email, password, username } = inputValue;
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-right",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://stock-trading-backend-t5eo.onrender.com/signup",
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          window.location.assign("https://stock-trading-dashboard-vbw6.onrender.com");
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      handleError(error.response?.data?.message || "Unable to sign up. Please try again.");
    }
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
      username: "",
    });
  };
  return (
    <div className="container signup-page-container">
      <div className="text-center header-section">
        <h1 className="main-heading"><b>Open a free demat and trading account online</b></h1>
        <p className="sub-heading text-muted">
          Start investing brokerage free and join a community of 1.8+ crore investors and traders
        </p>
      </div>
      <div className="row mt-5 align-items-center">
        <div className="col-md-7 d-none d-md-block text-center">
          <div className="graphics-container">
            <img 
              src="/media/Images/account_open.svg" 
              alt="Zerodha Platforms Ecosystem" 
              className="img-fluid" 
            />
          </div>
        </div>
        <div className="col-md-5 form-section">
          <h2 className="form-heading">Signup now</h2>
          <p className="form-subheading text-muted">Or track your existing application</p>
          <form onSubmit={handleSubmit}>
                 <h6>
                 Name<i class="fa-solid fa-address-card"></i>
            </h6>
          <div className="input-group mb-3 mobile-input-group">
          <input
              type="text"
              name="username"
              value = {username}
              className="form-control mobile-input"
              placeholder="Enter your Name"
              maxLength="20"
              onChange={handleOnChange}
              required
            />
          </div>
            <h6>
              Email<i class="fa-solid fa-envelope"></i>
            </h6>
          <div className="input-group mb-3 mobile-input-group">
          <input
              type="email"
              name="email"
              value = {email}
              className="form-control mobile-input"
              placeholder="Enter your Email"
              maxLength="30"
               onChange={handleOnChange}
            required       
            />
          </div>
           <h6>
              Password<i class="fa-solid fa-unlock-keyhole"></i>
            </h6>
          <div className="input-group mb-3 mobile-input-group">
          <input
              type="password"
              name="password"
              value={password}
              className="form-control mobile-input"
              placeholder="Enter your Password"
              maxLength="9"
               onChange={handleOnChange}
               required
            />
          </div>
          <button className="btn btn-primary w-100 signup-btn">
            Signup
          </button>
          </form>
           <ToastContainer />
          <Link to='/login' className="btn btn-default w-100 login-btn" >login</Link>
          
          <p className="disclaimer-text mt-3">
            By proceeding, you agree to the Zerodha <a href="#terms">terms</a> & <a href="#privacy">privacy policy</a>
          </p>

          <p className="nri-link mt-4">
            Looking to open NRI account? <a href="#nri">Click here</a>
          </p>
        </div>
      </div>
    </div>
  );
};