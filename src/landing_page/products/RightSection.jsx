import React from "react";

export default function RightSection({src, title , content , l1 , l2 , l3 , l4}){
    return(
        
        <div className="container ">
            <div className="row m-5">
            
                <div className="col-4 fs-5 ps-5" style={{paddingTop:'8rem'}}>
                    <h2 className="mb-4">{title}</h2>
                    <p className="mb-4 text-muted">{content}</p>

                    <div className="row">
                        <div className="col-6">
                            <a style={{textDecoration:'none'}} href= "#"
                            >{l1}<i class="fa-solid fa-arrow-right p-2"></i></a>
                            <br /><br />
                            <a href="#"><img src={l3} alt="" className="img-fluid" /></a>
                        </div>
                        <div className="col-6">
                            <a style={{textDecoration:'none'}} href="#">{l2}<i class="fa-solid fa-arrow-right p-2"></i></a>
                            <br /><br />
                            <a href="#"><img src={l4} alt="" className="img-fluid"/></a>
                        </div>
                    </div>
                </div>


                <div className="col-8 text-end">
                <img src={src} alt="" className="img-fluid "/>
                </div>
            </div>
        </div>
    )
}