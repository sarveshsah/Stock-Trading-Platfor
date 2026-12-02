import { Link } from "react-router-dom";
export default function CreateTicket() {
    return (
        <div className="accordion mt-5 mb-5 " id="myAccordion ">
            <div className="accordion-item ">
                <h2 className="accordion-header" id="headingOne">
                    <Link className="accordion-button collapsed" to="/Signup" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="false"
                        aria-controls="collapseOne">
                        <span className="me-2 text-primary">
                        <i className="bi bi-plus-circle"></i>
                        </span>
                        Account Opening
                    </Link>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse"
                    aria-labelledby="headingOne"
                    data-bs-parent="#myAccordion">
                    <div className="accordion-body">
                    </div>
                </div>
                
            </div>
            </div>
         
    )
}