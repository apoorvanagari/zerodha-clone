import React from "react";

export default function Hero(){
    return(
        <div className="container-lg" style={{width: '60%'}} >
            <div className="row justify-content-center align-items-center h-10 text-center">
                <div className="col-auto m-4">
                    <img src="/media/images/homeHero.png" alt="homeHero" className="img-fluid" />
                </div>
                <h2 className=" m-2" style={{opacity:'0.8'}}>Invest in everything</h2>
                <p className="m-2">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button type="button" class="btn mt-4" style={{width:'30%',height:'3rem',fontSize:'1.2rem',backgroundColor:'#387ED1', color:'white',marginBottom:'8rem'}}>Sign up for free</button>
            </div>
        </div>
    )
}