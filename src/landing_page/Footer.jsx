import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './Footer.css'
export default function Footer(){
    return(
        <div className='customFooter'>
            <div class="container ">
            <div class="row">
                <div class="col-lg col-md-4 col-sm-6 m-5">
                <img src="/media/images/logo.svg" alt="" width="70%" className='mb-3'/>
                <p className='text-muted mb-3'>© 2010 - 2025, Zerodha Broking Ltd.All rights reserved.</p>
                </div>
                <div class="col-lg col-md-4 col-sm-6">
                <h5 className='footerhead'>Account</h5> 
                <ul className='footerlinks'>
                    <li><a href="">Open demat account</a></li>
                    <li><a href="">Minor demat account</a></li>
                    <li><a href="">NRI demat account</a></li>
                    <li><a href="">Commodity</a></li>
                    <li><a href="">Dematerialisation</a></li>
                    <li><a href="">Fund transfer</a></li>
                    <li><a href="">MTF</a></li>
                    <li><a href="">Referral program</a></li>
                </ul>
                </div>
                <div class="col-lg col-md-4 col-sm-6">
                <h5 className='footerhead'>Support</h5> 
                <ul className='footerlinks'>
                    <li><a href="">Contact us</a></li>
                    <li><a href="">Support portal</a></li>
                    <li><a href="">How to file a complaint?</a></li>
                    <li><a href="">Status of your complaints</a></li>
                    <li><a href="">Bulletin</a></li>
                    <li><a href="">Circular</a></li>
                    <li><a href="">Z-Connect blog</a></li>
                    <li><a href="">Downloads</a></li>
                </ul>
                </div>
                <div class="col-lg col-md-4 col-sm-6">
                <h5 className='footerhead'>Company</h5>
                <ul className='footerlinks'>
                    <li><a href="">About</a></li>
                    <li><a href="">Philosophy</a></li>
                    <li><a href="">Press & media</a></li>
                    <li><a href="">Careers</a></li>
                    <li><a href="">Zerodha Cares (CSR)</a></li>
                    <li><a href="">Zerodha.tech</a></li>
                    <li><a href="">Open source</a></li>
                </ul>
                </div>
                <div class="col-lg col-md-4 col-sm-6">
                <h5 className='footerhead'>Quick links</h5> 
                <ul className='footerlinks'>
                    <li><a href="">Upcoming IPOs</a></li>
                    <li><a href="">Brokerage charges</a></li>
                    <li><a href="">Market holidays</a></li>
                    <li><a href="">Economic calendar</a></li>
                    <li><a href="">Calculators</a></li>
                    <li><a href="">Markets</a></li>
                    <li><a href="">Sectors</a></li>
                </ul>
                </div>


                <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
            </div>
           
            </div>
        </div>
    )
}