import React from "react";

export default function Education(){
    return(
        <div className="container ms-4  p-5">
            <div className="row">
                <div className="col-6 p-5">
                    <h3 className="mb-5 text-muted" style={{opacity:'0.9'}}>Free and Open Market Condition</h3>
                    <div className="mb-4">
                        <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                        <a href="" style={{textDecoration:'none',fontSize:'1.2rem',color:'#387ED1'}}>Varsity <i class="fa-solid fa-arrow-right p-2"></i></a>
                    </div>

                    <div>
                        <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                        <a href=""  style={{textDecoration:'none',fontSize:'1.2rem',color:'#387ED1'}}>TradingQ&A <i class="fa-solid fa-arrow-right p-2"></i></a>
                    </div>
                    
                </div>
                <div className="col-6 p-5">
                    <img src="\media\images\education.svg" alt="" className="img-fluid" style={{height:'90%'}}/>
                </div>

            </div>
        </div>
    )
}