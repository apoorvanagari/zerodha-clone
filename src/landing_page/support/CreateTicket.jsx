import React from "react";

export default function CreateTicket() {
  return (
    <div className="container m-5">
      <div className="row m-5">
        <h2>To create a ticket, select a relevant topic</h2>
        <div className="col-4 p-5">
            <p className="fs-4 p-3"><i class="fa-solid fa-circle-plus me-2"></i>Account Opening</p>
            
            <ul style={{ listStyleType: 'none'}} className="mb-5">
                 <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Resident individual
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Minor
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Non Resident Indian (NRI)
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Company, Partnership, HUF and LLP
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Glossary
                      </a>
                    </li>
            </ul>
         

            <p className="fs-4 p-3"><i class="fa-regular fa-circle-user me-2"></i>Your Zerodha Account</p>
            <ul style={{ listStyleType: 'none'}}>
                 <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Your Profile
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Account modification
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Client Master Report (CMR) and Depository Participant (DP)
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Nomination
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Transfer and conversion of securities
                      </a>
                    </li>
            </ul>
        </div>


        <div className="col-4 p-5">
            <p className="fs-4 p-3"><i class="fa-solid fa-spinner me-2"></i>Kite</p>
            <ul style={{ listStyleType: 'none'}} className="mb-4">
                 <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                         IPO
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Trading FAQs
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Margin Trading Facility (MTF) and Margins
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Charts and orders
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Alerts and Nudges
                      </a>
                    </li>
            </ul>


            <p className="fs-4 p-3"><i class="fa-solid fa-indian-rupee-sign me-2"></i>Funds</p>
            <ul style={{ listStyleType: 'none'}}>
                 <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                       Add money
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Withdraw money
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Add bank accounts
                      </a>
                    </li>
            </ul>
        </div>
        <div className="col-4 p-5">
            <p className="fs-4 p-3"><i class="fa-solid fa-terminal me-2"></i>Console</p>
            <ul style={{ listStyleType: 'none'}} className="mb-5">
                 <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                       Portfolio
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                       Corporate actions
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Funds statement
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Reports
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Profile
                      </a>
                    </li>
            </ul>

            <p className="fs-4 p-3"><i class="fa-solid fa-circle-notch me-2"></i>Coin</p>
            <ul style={{ listStyleType: 'none'}}>
                 <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Mutual funds
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        National Pension Scheme (NPS)
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Fixed Deposit (FD)
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                        Features on Coin
                      </a>
                    </li>
                    <li className="mb-3">
                      <a href="#" style={{ textDecoration: "none" }}>
                       Payments and Orders
                      </a>
                    </li>
            </ul>
        </div>
      </div>
    </div>
  );
}
