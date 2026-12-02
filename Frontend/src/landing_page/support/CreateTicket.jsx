// import '../Css/support.css'
// export default function CreateTicket() {
//     return (
//         <div className=" container accordion  p-5" id="myAccordion ">
//             <div className="accordion-item ">
//                 <h2 className="accordion-header" id="headingOne">
//                     <button className="accordion-button collapsed" type="button"
//                         data-bs-toggle="collapse"
//                         data-bs-target="#collapseOne"
//                         aria-expanded="false"
//                         aria-controls="collapseOne">
//                         <span className="me-2 text-primary">
//                             <i className="bi bi-plus-circle"> <i class="fa-solid fa-plus"></i></i>
//                         </span>
//                         Account Opening
//                     </button>
//                 </h2>
//                 <div id="collapseOne" className="accordion-collapse collapse"
//                     aria-labelledby="headingOne"
//                     data-bs-parent="#myAccordion">
//                     <div className="accordion-body" style={{textAlign:'left',display:'flex', justifyContent:'flex-start', marginRight:'auto', marginLeft:0}}>
//                           <ul >
//                             <li>resident individual</li>
//                              <li>resident individual</li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>
//             &nbsp;
//             <div className="accordion-item ">
//                 <h2 className="accordion-header" id="headingOne">
//                     <button className="accordion-button collapsed" type="button"
//                         data-bs-toggle="collapse"
//                         data-bs-target="#collapseOne"
//                         aria-expanded="false"
//                         aria-controls="collapseOne">
//                         <span className="me-2 text-primary">
//                             <i className="bi bi-plus-circle"> <i class="fa-solid fa-plus"></i></i>
//                         </span>
//                         Your Zerodha Account
//                     </button>
//                 </h2>
//                 <div id="collapseOne" className="accordion-collapse collapse"
//                     aria-labelledby="headingOne"
//                     data-bs-parent="#myAccordion">
//                     <div className="accordion-body">
                      
//                     </div>
//                 </div>
//             </div>
//              &nbsp;
//             <div className="accordion-item ">
//                 <h2 className="accordion-header" id="headingOne">
//                     <button className="accordion-button collapsed" type="button"
//                         data-bs-toggle="collapse"
//                         data-bs-target="#collapseOne"
//                         aria-expanded="false"
//                         aria-controls="collapseOne">
//                         <span className="me-2 text-primary">
//                             <i className="bi bi-plus-circle"> <i class="fa-solid fa-plus"></i></i>
//                         </span>
//                         Kite
//                     </button>
//                 </h2>
//                 <div id="collapseOne" className="accordion-collapse collapse"
//                     aria-labelledby="headingOne"
//                     data-bs-parent="#myAccordion">
//                     <div className="accordion-body">
                      
//                     </div>
//                 </div>
//             </div>
//              &nbsp;
//             <div className="accordion-item ">
//                 <h2 className="accordion-header" id="headingOne">
//                     <button className="accordion-button collapsed" type="button"
//                         data-bs-toggle="collapse"
//                         data-bs-target="#collapseOne"
//                         aria-expanded="false"
//                         aria-controls="collapseOne">
//                         <span className="me-2 text-primary">
//                             <i className="bi bi-plus-circle"> <i class="fa-solid fa-plus"></i></i>
//                         </span>
//                         Funds
//                     </button>
//                 </h2>
//                 <div id="collapseOne" className="accordion-collapse collapse"
//                     aria-labelledby="headingOne"
//                     data-bs-parent="#myAccordion">
//                     <div className="accordion-body">
                      
//                     </div>
//                 </div>
//             </div>
//              &nbsp;
//             <div className="accordion-item ">
//                 <h2 className="accordion-header" id="headingOne">
//                     <button className="accordion-button collapsed" type="button"
//                         data-bs-toggle="collapse"
//                         data-bs-target="#collapseOne"
//                         aria-expanded="false"
//                         aria-controls="collapseOne">
//                         <span className="me-2 text-primary">
//                             <i className="bi bi-plus-circle"> <i class="fa-solid fa-plus"></i></i>
//                         </span>
//                         Console
//                     </button>
//                 </h2>
//                 <div id="collapseOne" className="accordion-collapse collapse"
//                     aria-labelledby="headingOne"
//                     data-bs-parent="#myAccordion">
//                     <div className="accordion-body">
                      
//                     </div>
//                 </div>
//             </div>
//              &nbsp;
//             <div className="accordion-item ">
//                 <h2 className="accordion-header" id="headingOne">
//                     <button className="accordion-button collapsed" type="button"
//                         data-bs-toggle="collapse"
//                         data-bs-target="#collapseOne"
//                         aria-expanded="false"
//                         aria-controls="collapseOne">
//                         <span className="me-2 text-primary">
//                             <i className="bi bi-plus-circle"> <i class="fa-solid fa-plus"></i></i>
//                         </span>
//                         Your Zerodha Account
//                     </button>
//                 </h2>
//                 <div id="collapseOne" className="accordion-collapse collapse"
//                     aria-labelledby="headingOne"
//                     data-bs-parent="#myAccordion">
//                     <div className="accordion-body">
                      
//                     </div>
//                 </div>
//             </div>
//         </div>

//     )
// }

import { useId, useState } from "react";
import "../Css/support.css";

const ticketCategories = [
  {
    title: "Account opening",
    items: ["Resident individual account", "Non-resident individual account"],
  },
  {
    title: "Your Zerodha account",
    items: ["Profile and account settings", "Login and security help"],
  },
  {
    title: "Kite",
    items: ["Orders and trades", "Charts and platform features"],
  },
  {
    title: "Funds",
    items: ["Add or withdraw funds", "Margin and fund statement"],
  },
  {
    title: "Console",
    items: ["Reports and tax documents", "Portfolio and holdings"],
  },
];

export default function CreateTicket() {
  const [openIndex, setOpenIndex] = useState(null);
  const idPrefix = useId();

  function toggleCategory(index) {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <section className="ticket-support" aria-labelledby={`${idPrefix}-title`}>
      <div className="ticket-support__intro">
        <p className="ticket-support__eyebrow">Support</p>
        <h1 id={`${idPrefix}-title`}>Create a ticket</h1>
        <p>Choose the topic that best matches your question.</p>
      </div>

      <div className="ticket-accordion">
        {ticketCategories.map((category, index) => {
          const isOpen = openIndex === index;
          const headingId = `${idPrefix}-heading-${index}`;
          const panelId = `${idPrefix}-panel-${index}`;

          return (
            <article className="ticket-accordion__item" key={category.title}>
              <h2 id={headingId} className="ticket-accordion__heading">
                <button
                  type="button"
                  className="ticket-accordion__button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCategory(index)}
                >
                  <span>{category.title}</span>
                  <span className="ticket-accordion__icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h2>

              {isOpen && (
                <div
                  id={panelId}
                  className="ticket-accordion__panel"
                  role="region"
                  aria-labelledby={headingId}
                >
                  <ul>
                    {category.items.map((item) => (
                      <li key={item}>
                        <button type="button" className="ticket-accordion__link">
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}