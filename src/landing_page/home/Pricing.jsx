import React from "react"
export default function Pricing(){
    return(
       <div className="container ms-4 mt-5">
        <div className="row">
            <div className="col-6 p-5">
                <img src="\media\images\pricing0.svg" alt="" className="img-fluid" style={{width:'30%'}}/>
                <img src="\media\images\pricing0.svg" alt="" className="img-fluid" style={{width:'30%'}}/>
                <img src="\media\images\pricing0.svg" alt="" className="img-fluid" style={{width:'30%'}}/>
            </div>
            <div className="col-6 p-5">
                <h3 className="mb-2 p-2 text-muted">Unbeatable pricing</h3>
                <p className=" p-2">We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                <a href="" className= "p-2"style={{textDecoration:'none',fontSize:'1.2rem',color:'#387ED1'}}>See Pricing <i class="fa-solid fa-arrow-right p-2"></i></a>
            </div>
        </div>
        </div>
    )
}