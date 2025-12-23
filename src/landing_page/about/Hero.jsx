import React from "react";

export default function Hero(){
    return(
        <div>
            <div className="m-5 p-5 text-muted">
                <h3 className="text-center">We pioneered the discount broking model in India.</h3>
                <h3 className="text-center">Now, we are breaking ground with our technology.</h3>
            </div>
           
            <div className="container m-5">
                <div className="row border-top m-5">
                    
                    <div className="col-6" style={{padding : '6rem' ,fontSize:'1.1rem',opacity:'0.9',lineHeight:'1.5'}}>
                        <p className="mb-4">We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>
                        <p className="mb-4">Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>
                        <p className="mb-4">Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
                    </div>
                    <div className="col-6" style={{padding : '6rem' ,fontSize:'1.1rem',opacity:'0.9',lineHeight:'1.5'}}>
                        <p className="mb-4">In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>
                        <p className="mb-4"><a href="#" style={
                            {textDecoration:'none'}
                        }>Rainmatter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>
                        <p className="mb-4">And yet, we are always up to something new every day. Catch up on the latest updates on our <a href="#" style={
                            {textDecoration:'none'}
                        }>blog</a> or see what the media is <a href="#" style={
                            {textDecoration:'none'}
                        }>saying about us</a> or learn more about our business and product philosophies.</p>
                    </div>
                </div>
            </div>
            
        </div>
    )
}