import React from "react";



export default function Team(){
    return(
        <div className="container"> 
            <div className="row  m-5">
                <h1 className="fs-2 text-center mb-5 text-muted">People</h1>
                <div className="col-6 mt-4 ps-5">
                    <img src="/media/images/nithinKamath.jpg" alt="" className="img-fluid rounded-circle d-block mx-auto"
                    style={{height:'55%'}}/>
                    <h3 className="text-center fs-4 m-3">Nithin Kamath</h3>
                    <p className="text-center">Founder, CEO</p>
                </div>
                <div className="col-6 " style={{paddingTop:'6rem',paddingRight:'6rem', fontSize:'1.1rem',opacity:'0.8',lineHeight:'1.5'}}>
                <p >
                    Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p> 
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    
                    <p>Playing basketball is his zen.</p>
                   
                    <p>Connect on <a href="#" style={{textDecoration:'none'}}>Homepage</a> / 
                    <a href="#" style={{textDecoration:'none'}}>TradingQnA</a> / 
                    <a href="#" style={{textDecoration:'none'}}>Twitter</a></p>
            </div>
            </div>
            
        </div>
    )
} 