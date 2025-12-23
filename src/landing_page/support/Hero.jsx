import React from "react";

export default function Hero(){
    return(
        <div className="p-5" style={{backgroundColor:'#F5F5F5'}}>
            <div style={{
                display:'flex'
            }}>
                <h1 className="text-muted mb-4">Support Portal</h1>
                <button className="ms-auto" style={{height:'3rem',width:'10%',color:'#fff',backgroundColor:'#387ED1',border:'none',borderRadius:'0.5rem'}}>My tickets</button>
            </div>
            

            <div style={{ position: "relative", margin: "auto" }}>
            <i
                className="fa-solid fa-magnifying-glass"
                style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#888",
                }}
            ></i>
            <input
                type="text"
                placeholder="Eg: How do I open my account, How do I activate F&O"
                style={{
                height:'4rem',
                width: "100%",
                padding: "10px 10px 10px 35px", // add left padding so text doesn’t overlap icon
                borderRadius: "5px",
                border: 'none',
                }}
            />
            </div>
        </div>
    )
}