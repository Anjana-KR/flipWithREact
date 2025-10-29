import React from "react";
 import instaLogo from '../assets/images/insta-logo.svg'
 import storeLogo from'../assets/images/storeLogo.svg';
 import  helpLogo from '../assets/images/HelpLogo.svg';
 import giftLogo from '../assets/images/giftCardsLogo.svg'
 import batmanLogo from '../assets/images/batmanLogo.svg'
 import paymentLogo from '../assets/images/paymentLogo.svg'


function Footer() {
  return (
    <div className="footer-container">
      <footer>
        <div style={{ width: "100%" }}>
          <div>
            <div className="footer-categories-container">
              {/* about */}


              <div className="">
                 <div className="about-heading"> ABOUT</div>

                

                <a href="" className="common-footer-texts">
                  Contact Us
                </a>
                <a href="" className="common-footer-texts">
                  Careers
                </a>
                <a href="" className="common-footer-texts">
                  Flipkart Stories
                </a>
                <a href="" className="common-footer-texts">
                  Press
                </a>
                <a href="" className="common-footer-texts">
                  Corporate Information
                </a> 
              </div>
              {/* group-companines */}

              <div className="">
                 <div className="about-heading">  GROUP COMPANIES</div>
                
                <a href="" className="common-footer-texts">
                  Myntra
                </a>
                <a href="" className="common-footer-texts">
                  Cleartrip
                </a>
                <a href="" className="common-footer-texts">
                  Shopsy
                </a>
              </div>
              {/* help */}

              <div className="">
                 <div className="about-heading"> HELP</div>
               
                <a href="" className="common-footer-texts">
                  Payments
                </a>
                <a href="" className="common-footer-texts">
                  Shipping
                </a>
                <a href="" className="common-footer-texts">
                  Cancelation &Returns
                </a>
                <a href="" className="common-footer-texts">
                  FAQ
                </a>
              </div>

              {/* consumer-policy */}

              <div className="">
                 
                 <div className="about-heading">
                     CONSUMER POLICY
                 </div>
                
                <a href="" className="common-footer-texts">
                  Cancellation & Returns
                </a>
                <a href="" className="common-footer-texts">
                  Terms of Use
                </a>
                <a href="" className="common-footer-texts">
                  Security
                </a>
                <a href="" className="common-footer-texts">
                  Privacy
                </a>
                <a href="" className="common-footer-texts">
                  Sitemap
                </a>
                <a href="" className="common-footer-texts">
                  Grievance Redressal
                </a>
                <a href="" className="common-footer-texts">
                  EPR Compliance
                </a>
              </div>

              {/* mail us */}
              <div className="">
                <div className="mail-us-container">

                  <div className="about-heading">Mail Us:</div>
                  <div style={{ marginBottom: "16px" }}>
                    <p className="pTexts">Flipkart Internet Private Limited, </p>
                    < p className="pTexts"> Buildings Alyssa, Begonia & </p>
                    <p className="pTexts"> Clove Embassy Tech Village, </p>
                    <p className="pTexts"> Outer Ring Road, Devarabeesanahalli Village, </p>
                    <p className="pTexts" > Bengaluru, 560103, </p>
                    <p className="pTexts"> Karnataka, India</p>
                  </div>

                  <div className="about-heading"> Social :</div>
                  <div className="social-connection">   

                    <div className="social-icon-holder">
                      <a href="" style={{ textDecoration: "none" }}>
                        <svg
                          xmlns:xlink="http://www.w3.org/1999/xlink"
                          width="25"
                          height="24"
                          viewBox="0 0 25 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12.9331 21C17.9037 21 21.9331 16.9706 21.9331 12C21.9331 7.02944 17.9037 3 12.9331 3C7.96254 3 3.93311 7.02944 3.93311 12C3.93311 16.9706 7.96254 21 12.9331 21Z"
                            stroke="white"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                          <path
                            d="M16.6831 8.25H15.1831C14.5864 8.25 14.0141 8.48705 13.5921 8.90901C13.1702 9.33097 12.9331 9.90326 12.9331 10.5V21"
                            stroke="white"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                          <path
                            d="M9.93311 13.5H15.9331"
                            stroke="white"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </a>
                    </div>

                    <div className="social-icon-holder">
                      <a href="" style={{ textDecoration: "none" }}>
                        <svg
                          xmlns:xlink="http://www.w3.org/1999/xlink"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clip-path="url(#clip0_183_20)">
                            <path
                              d="M13.5436 10.6179L20.0971 3H18.5441L12.8537 9.61448L8.30887 3H3.06689L9.93964 13.0023L3.06689 20.9908H4.61994L10.6291 14.0056L15.4288 20.9908H20.6708L13.5432 10.6179H13.5436ZM11.4165 13.0904L10.7202 12.0944L5.17953 4.16911H7.56491L12.0363 10.5651L12.7326 11.5611L18.5448 19.8748H16.1595L11.4165 13.0908V13.0904Z"
                              fill="white"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_183_20">
                              <rect
                                x="3.06689"
                                y="3"
                                width="17.6039"
                                height="18"
                                rx="0.2"
                                fill="white"
                              ></rect>
                            </clipPath>
                          </defs>
                        </svg>
                      </a>
                    </div>

                    <div className="social-icon-holder">
                        <a href="" style={{textDecoration:"none"}}>
                             <svg xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" width="25"
                      height="24" viewBox="0 0 25 24" fill="none">
                      <g id="YoutubeLogo">
                        <path id="Vector" d="M15.9331 12L11.4331 9V15L15.9331 12Z" stroke="white" stroke-width="1.5"
                          stroke-linecap="round" stroke-linejoin="round"></path>
                        <path id="Vector_2"
                          d="M3.18311 12C3.18311 14.7895 3.47131 16.4263 3.69039 17.2675C3.74896 17.4972 3.86142 17.7097 4.01847 17.8873C4.17552 18.0649 4.37263 18.2026 4.59347 18.2888C7.73193 19.4949 12.9331 19.4618 12.9331 19.4618C12.9331 19.4618 18.1342 19.4949 21.2727 18.2888C21.4936 18.2026 21.6907 18.0649 21.8477 17.8873C22.0048 17.7097 22.1172 17.4972 22.1758 17.2675C22.3949 16.4263 22.6831 14.7896 22.6831 12C22.6831 9.21039 22.3949 7.57368 22.1758 6.73248C22.1173 6.50273 22.0048 6.29025 21.8477 6.11264C21.6907 5.93502 21.4936 5.79738 21.2727 5.71113C18.1343 4.50506 12.9331 4.53818 12.9331 4.53818C12.9331 4.53818 7.73199 4.50506 4.5935 5.71112C4.37266 5.79737 4.17555 5.93501 4.0185 6.11262C3.86145 6.29024 3.74898 6.50272 3.69041 6.73246C3.47132 7.57366 3.18311 9.21039 3.18311 12Z"
                          stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                      </g>
                    </svg>

                        </a>
                    </div>
                     <div className="social-icon-holder">
                        <a href="" style={{textDecoration:"none"}}>
                             <img src={instaLogo} alt="" />
                            
                            

                        </a>
                     </div>


                  </div>
                </div>
              </div>

              {/* registerd -office address */}
              <div className="">
                <div className="about-heading"></div>

                  <p className="pTexts">Flipkart Internet Private Limited, </p>
                    < p className="pTexts"> Buildings Alyssa, Begonia & </p>
                    <p className="pTexts"> Clove Embassy Tech Village, </p>
                    <p className="pTexts"> Outer Ring Road, Devarabeesanahalli Village, </p>
                    <p className="pTexts" > Bengaluru, 560103, </p>
                    <p className="pTexts"> Karnataka, India</p>
                    <p className="pTexts">  CIN : U51109KA2012PTC066107 </p>
                     <p className="pTexts">Telephone
                        <a href="" className="mob-num" >044-45614700</a>
                        /
                        <a href="" className="mob-num">044-67415800</a>
                     </p>


              </div>
            </div>

            <div className="footer-end">
                 <div className="footer-end-items">
                    <img src={storeLogo} alt="" />
                    <a href="" className="elements-text">
                        <span>Become a seller</span>
                    </a>

                 </div>

                 <div className="footer-end-items">
                    <img src={batmanLogo} alt="" />
                    <a href="" className="elements-text">
                        <span>Advertise</span>
                    </a>

                 </div>

                 <div className="footer-end-items">
                    <img src={giftLogo} alt="" />
                    <a href="" className="elements-text">
                        <span>Gift cards</span>
                    </a>

                 </div>

                 <div className="footer-end-items">
                    <img src={helpLogo} alt="" />
                    <a href="" className="elements-text">
                        <span>Help Center</span>
                    </a>

                 </div>
                  <span style={{color:"#ffff", fontSize:"12px"}} >
                    © 2007-
                    2025
                    <span style={{color:"#ffff", fontSize:"12px"}} >  Flipkart.com</span>
                  </span>
                   <img src={paymentLogo} alt="" />


            </div>
          </div>
        </div>
      </footer>  
    </div>
  );
}

export default Footer;

 