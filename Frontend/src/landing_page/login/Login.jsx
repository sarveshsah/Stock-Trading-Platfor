import { useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import axios from 'axios';
import "../Css/login.css";
export default function Login  ()  {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const { email, password } = inputValue;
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
      position: "bottom-left",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://stock-trading-backend-t5eo.onrender.com/login",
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
      handleError(error.response?.data?.message || "Unable to log in. Please try again.");
    }
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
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
          <h2 className="form-heading">Login now</h2>
          <p className="form-subheading text-muted">Or track your existing application</p>
          <form onSubmit={handleSubmit}>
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
               onChange={handleOnChange}
            />
          </div>
           <h6>
              Password<i class="fa-solid fa-unlock-keyhole"></i>
            </h6>
          <div className="input-group mb-3 mobile-input-group">
          <input
              type="password"
              name="password"
              value = {password}
              className="form-control mobile-input"
              placeholder="Enter your Password"
              maxLength="9"
               onChange={handleOnChange}
            />
          </div>

          <button type='submit' className="btn btn-default w-100 login-btn" >Submit</button>
         </form>
          <p className="disclaimer-text mt-3">
            <ToastContainer />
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
