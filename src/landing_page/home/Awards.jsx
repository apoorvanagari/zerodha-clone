import React from "react"
export default function Awards(){
    return(
       <div className="container ms-4">
        <div className="row">
            <div className="col-6">
                <img src="media/images/largestBroker.svg" alt="" className="img-fluid p-5"/>
            </div>
            <div className="col-6 p-5">
                <h2 className="mb-2 pt-4">Largest Stock broker in India</h2>
                <p className="mb-5">2+ million zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
               
                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Commodity derivates</p></li>
                                <li><p>Currency derivates</p></li>
                            </ul>
                        </div>
                        <div className="col-6">
                                <li><p>Stocks and IPOs</p></li>
                                <li><p>Direct Mutual funds</p></li>
                                <li><p>Bonds and gov. Securities</p></li>
                        </div>
                    </div>

                    <img src="/media/images/pressLogos.png" alt="" style={{width:'85%'}}/>
                </div>
                
        
        </div>
       </div>
    )
} 