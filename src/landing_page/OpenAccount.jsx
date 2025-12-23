export default function OpenAccount(){
    return(
        
        <div className="mb-5" style={{
            margin :'2 rem',
            textAlign: 'center'}}>

            <h3 style={{margin :'1rem',
                        opacity: '0.9'
            }}>Open a Zerodha account</h3>
            <p style={{margin :'1rem',
                        opacity: '0.8',
                        textAlign: 'center'
                    }}>
                Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
            <button style={{
                height : '3.5rem',
                width: '20%',
                backgroundColor: '#387ED1',
                fontSize :'1.2rem',
                padding:'0.6rem',
                textAlign: 'center',
                color: 'white',
                borderRadius: '5px',
                border: 'none',
                margin :'1rem',
                fontWeight: '600'
            }}>Sign up for free</button>
        </div>
    )
}