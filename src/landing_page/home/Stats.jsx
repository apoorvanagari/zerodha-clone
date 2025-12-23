import React from "react";

export default function Stats(){
    return(
        <div className="container ms-4  p-5">
            <div className="row">
                <div className="col-6 p-5">
                    <h3 className="mb-5" style={{opacity:'0.9'}}>Trust with confidence</h3>
                    <div className="mb-5">
                        <h4 className="mb-3 fs-4" style={{opacity:'0.9'}}>Customer-first always</h4>
                        <p style={{opacity:'0.7'}}>
                            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
                        </p>
                    </div>
                    <div  className="mb-5">
                        <h4 className="mb-3 fs-4" style={{opacity:'0.9'}}>No spam or gimmicks</h4>
                        <p style={{opacity:'0.7'}}>
                            No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href="" style={{textDecoration:'none'}}>Our philosophies.</a>
                        </p>
                    </div>
                    <div  className="mb-5">
                        <h4 className="mb-3 fs-4" style={{opacity:'0.9'}}>The Zerodha universe</h4>
                        <p style={{opacity:'0.7'}}>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div  className="mb-3">
                        <h4 className="mb-3 fs-4" style={{opacity:'0.9'}}>Do better with money</h4>
                        <p style={{opacity:'0.7'}}>With initiatives like <a href="" style={{textDecoration:'none'}}>Nudge</a> and <a href="" style={{textDecoration:'none'}}>Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money..</p>
                    </div>

                </div>
                <div className="col-6 p-5">
                    <img src="\media\images\ecosystem.png" alt="" className="img-fluid" style={{height:'90%'}}/>
                    <a href="" className="m-4" style={{textDecoration:'none',fontSize:'1.2rem',color:'#387ED1'}}>Explore Our Products <i class="fa-solid fa-arrow-right p-2"></i></a>
                    <a href="" className= "m-4"style={{textDecoration:'none',fontSize:'1.2rem',color:'#387ED1'}}>Try Kite demo <i class="fa-solid fa-arrow-right p-2"></i></a>
                </div>

               <img src="/media/images/pressLogos.png" alt="" style={{width:'65%', marginLeft:'15rem'}}/>
            </div>
        </div>
    )
}