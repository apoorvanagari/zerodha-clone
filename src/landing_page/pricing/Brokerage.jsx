import React from "react";

export default function Brokerage(){
    return(
        <div>
            <div className="container border-top">
                <div className="row p-5 mt-5">
                    <div className="col-8 p-5">
                        <a href="#" style={{textDecoration:'none'}} className="text-center"><h5>Brokerage calculator</h5></a>
                        <ul style={{lineHeight:'2'}} className="text-muted">
                            <li>MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
                            <li>MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
                            <li>MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
                        </ul>
                    </div>
                    <div className="col-4 p-5">
                        <a href="#" style={{textDecoration:'none'}} className="text-center"><h5>List of charges</h5></a>
                        
                    </div>
                    
                </div>

            </div>
        </div>
    )
} 