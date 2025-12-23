import React from 'react';

export default function Universe() {
  return (
    <div className="container">
      <p className="fs-4 m-5 text-center text-muted">
        Want to know more about our technology stack? Check out the{' '}
        <a href="#" style={{ textDecoration: 'none' }}>
          Zerodha.tech blog.
        </a>
      </p>

      <h2 className="fs-3 text-center text-muted mt-5 mb-3">The Zerodha Universe</h2>
      <p className="text-center text-muted mb-5">
        Extend your trading and investment experience even further with our partner platforms
      </p>

      <div className="row gx-5 gy-5 px-5">
       
        <div className="col-md-4 p-5">
          <a href="#" className="text-decoration-none text-dark d-block text-center">
            <img
              src="/media/images/zerodhaFundhouse.png"
              alt=""
              className="img-fluid mb-3"
              style={{ height: '3rem' }}
            />
            <p className="text-muted px-2 pb-5">
              Our asset management venture that is creating simple and transparent index funds to help you save for your goals.
            </p>
          </a>

          <a href="#" className="text-decoration-none text-dark d-block text-center mt-4">
            <img
              src="/media/images/streakLogo.png"
              alt=""
              className="img-fluid mb-3"
              style={{ height: '3rem' }}
            />
            <p className="text-muted px-2 pb-5">
              Systematic trading platform that allows you to create and backtest strategies without coding.
            </p>
          </a>
        </div>

        {/* Column 2 */}
        <div className="col-md-4 p-5">
          <a href="#" className="text-decoration-none text-dark d-block text-center">
            <img
              src="/media/images/sensibullLogo.svg"
              alt=""
              className="img-fluid mb-3"
              style={{ height: '3rem' }}
            />
            <p className="text-muted px-2 pb-5">
              Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.
            </p>
          </a>

          <a href="#" className="text-decoration-none text-dark d-block text-center mt-4">
            <img
              src="/media/images/smallcaseLogo.png"
              alt=""
              className="img-fluid mb-3"
              style={{ height: '3rem' }}
            />
            <p className="text-muted px-2 pb-4">
              Thematic investing platform that helps you invest in diversified baskets of stocks or ETFs.
            </p>
          </a>
        </div>

        {/* Column 3 */}
        <div className="col-md-4 p-5">
          <a href="#" className="text-decoration-none text-dark d-block text-center">
            <img
              src="/media/images/goldenpiLogo.png"
              alt=""
              className="img-fluid mb-3"
              style={{ height: '3rem' }}
            />
            <p className="text-muted px-2 pb-5">
              Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.
            </p>
          </a>

          <a href="#" className="text-decoration-none text-dark d-block text-center mt-4">
            <img
              src="/media/images/dittoLogo.png"
              alt=""
              className="img-fluid mb-3"
              style={{ height: '3rem' }}
            />
            <p className="text-muted px-2">
              Personalized advice on life and health insurance. No spam and no mis-selling.
            </p>
          </a>
        </div>

       <div className="d-flex justify-content-center">
  <button
    type="button"
    className="btn"
    style={{
      width: '25%',
      height: '3rem',
      fontSize: '1.2rem',
      backgroundColor: '#387ED1',
      color: 'white',
      marginBottom: '8rem'
    }}
  >
    Sign up for free
  </button>
</div>

      </div>
    </div>
  );
}
