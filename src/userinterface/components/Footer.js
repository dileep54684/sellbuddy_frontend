import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import EastIcon from '@mui/icons-material/East';
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

export default function Footer() {

    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    const [open , setOpen] = React.useState(false);
    const [opentwo , SetOpenTwo] = React.useState(false);
    const [Arrow , setArrow] = React.useState(KeyboardArrowDownIcon);
    const [Arrowtow , setArrowTwo] = React.useState(KeyboardArrowDownIcon);

    const[youTube , setYoutube] = React.useState("#fff");
    const[facebook , setFacebook] = React.useState("#fff");
    const[instagram , setInstagram] = React.useState("#fff");
    const[linkedIn , setLinkedIn] = React.useState("#fff");
    const[twitter , setTwitter] = React.useState("#fff");
    
    
    

    function handleOpen(){
        if(open==false){
            setOpen(true);
            setArrow(KeyboardArrowUpIcon);
        }
        if(open==true){
            setOpen(false)
            setArrow(KeyboardArrowDownIcon);
        }
        if(opentwo==true){
            SetOpenTwo(false);
            setArrowTwo(KeyboardArrowDownIcon);
        }
    }

     function handleOpenTwo(){
        if(opentwo==false){
            SetOpenTwo(true);
             setArrowTwo(KeyboardArrowUpIcon);
        }
        if(opentwo==true){
            SetOpenTwo(false);
            setArrowTwo(KeyboardArrowDownIcon);
        }
        if(open==true){
            setOpen(false)
            setArrow(KeyboardArrowDownIcon);
        }
        
    }



    if (isSmallScreen) {
        return (
                
               <div style={{ display: 'flex', flexDirection:'column ' ,  alignItems: 'start', paddingTop: '4%', paddingBottum:'4%' ,  justifyContent: 'center', gap: '3%', height: 'auto', width: '100%', background: '#1D1D1D' }}>

                        <div style={{ color: '#fff', width: '100%' , padding:20 }}>

                        <div style={{ fontWeight: 'bold' }} >CONNECT WITH US</div>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '90%', height: 45, background: '#fff', borderRadius: 10, border: '1px solid #fff', padding: 2, paddingLeft: 10 }}  >

                            <input type="email" placeholder="Enter Email ID" style={{ width: "100%", height: '100%', outline: 'none', fontSize: '1rem', color: '#c5b8ba', border: '0px' }} />
                            <EastIcon style={{ color: "darkgray", marginRight: 10, fontSize: '1.2rem' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 40, width: '80%' }}>
                            <div style={{ width: '100%', paddingTop: 20, display: 'flex', gap: 20 }}>
                                <YouTubeIcon onMouseEnter={()=>setYoutube("#FF0000")} onMouseLeave={()=>setYoutube("#fff")} style={{cursor:'pointer' , color:youTube}} />
                                <FacebookIcon onMouseEnter={()=>setFacebook("#0077B5")} onMouseLeave={()=>setFacebook("#fff")} style={{cursor:'pointer' , color:facebook}} />
                                <InstagramIcon onMouseEnter={()=>setInstagram("#FC01C9")} onMouseLeave={()=>setInstagram("#fff")} style={{cursor:'pointer' , color:instagram}} />
                                <LinkedInIcon onMouseEnter={()=>setLinkedIn("#0077B5")} onMouseLeave={()=>setLinkedIn("#fff")} style={{cursor:'pointer' , color:linkedIn}} />
                                <TwitterIcon onMouseEnter={()=>setTwitter("#0075B5")} onMouseLeave={()=>setTwitter("#fff")} style={{cursor:'pointer' , color:twitter}} />
                            </div>

                        </div>

                    </div>


                <div style={{display:'flex' , flexDirection:'column' , gap:10 , width:'100%' , justifyContent:'center', alignItems:"center" }} >
                    
                     <div style={{height:'1px' , width:'95%' , background:'#fff' }}></div>


                <div style={{ width:"95%" , display:'flex' , justifyContent:'space-between',  color: '#fff' }}>
                        <div style={{ fontWeight:900 , fontSize: '1rem' }} >Useful Links</div>
                        <Arrow onClick={handleOpen}  style={{color:'#fff'}} />
                 </div>

                {open ? <div style={{ color:"#fff",  width:'95%', display:'flex' , alignItems:'start' ,fontWeight: 'bolder', fontSize: '0.9rem', gap: 20 }} >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                <div>About SaleBuddy</div>
                                <div>Help And Support</div>
                                <div>FAQs</div>
                                <div>Buying Guide</div>
                                <div>Return Policy</div>
                                <div>B2B Orders</div>
                                <div>Store Locator</div>
                                <div>E-Waste</div>
                                <div>Franchise Opportunity</div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} >
                                <div>Site Map</div>
                                <div>Careers At SaleBuddy</div>
                                <div>Terms of Use</div>
                                <div>Disclaimer</div>
                                <div>Privacy Policy</div>
                                <div>Unboxed</div>
                                <div>Gift Card</div>
                                <div>SaleBuddy E-Star</div>
                            </div>
                        </div>  :<></>}



                 <div style={{height:'1px' , width:'95%' , background:'#fff' }}></div>

                  <div style={{ width:"95%"  , display:'flex' , justifyContent:'space-between',  color: '#fff' }}>
                        <div style={{ fontWeight:900, fontSize: '1rem' }} >PRODUCTS</div>
                         <Arrowtow onClick={handleOpenTwo}  style={{color:'#fff'}} />
                 </div>

                 {opentwo ? <div style={{ display: 'flex' ,color:'#fff',  width:'95%' , alignItems:'start' , fontWeight: 'bolder', fontSize: '0.9rem', gap: 20 }} >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: 150 }} >
                                <div>Televisions & Accessories</div>
                                <div>Home Appliances</div>
                                <div>Phones & Wearables</div>
                                <div>Computers & Tablets</div>
                                <div>Kitchen Appliances</div>
                                <div>Audio & Video</div>
                                <div>Health & Fitness</div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} >
                                <div>Grooming & Personal Care</div>
                                <div>Cameras & Accessories</div>
                                <div>Smart Devices</div>
                                <div>Gaming</div>0
                                <div>Accessories</div>
                                <div>Top Brands</div>
                            </div>
                        </div> : <></>}

                 <div style={{height:'1px' , width:'95%' , background:'#fff' , marginBottom:50 }}></div>   

                <div style={{ color: "#fff", fontSize: '0.9rem' , marginTop:"-30px"  }}>© Copyright 2025 SaleBuddy. All rights reserved</div>
 
                <div style={{width:'100%' , height:20 }}> </div>
               
                </div>

                    

                    

                </div>

    )
    }



    return (



        <div style={{ display: 'flex', alignItems: 'start',margin:'auto' ,paddingTop: '4%', justifyContent: 'center', gap: '3%', height: 'auto',  padding:matches?'0px':'50px' , width: '100%', background: '#1D1D1D' }}>

            {matches ? <div></div> :
                <div style={{ display: 'flex' ,alignItems: 'start', paddingTop: '2%', marginLeft:'-60px', justifyContent: 'center', gap: '3%', height: 'auto', width: '90%', background: '#1D1D1D' }} >

                    <div style={{  color: '#fff', width: '25%' }}>

                        <div style={{ fontWeight: 'bold' }} >CONNECT WITH US</div>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '95%', height: 45, background: '#fff', borderRadius: 10, border: '1px solid #fff', padding: 2, paddingLeft: 10 }}  >

                            <input type="email" placeholder="Enter Email ID" style={{ width: "100%", height: '100%', outline: 'none', fontSize: '1rem', color: '#c5b8ba', border: '0px' }} />
                            <EastIcon style={{ color: "darkgray", marginRight: 10, fontSize: '1.2rem' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 40, width: '80%' }}>
                            <div style={{ width: '100%', paddingTop: 20, display: 'flex', gap: 20 }}>
                                <YouTubeIcon onMouseEnter={()=>setYoutube("#FF0000")} onMouseLeave={()=>setYoutube("#fff")} style={{cursor:'pointer' , color:youTube}} />
                                <FacebookIcon onMouseEnter={()=>setFacebook("#0077B5")} onMouseLeave={()=>setFacebook("#fff")} style={{cursor:'pointer' , color:facebook}} />
                                <InstagramIcon onMouseEnter={()=>setInstagram("#FC01C9")} onMouseLeave={()=>setInstagram("#fff")} style={{cursor:'pointer' , color:instagram}} />
                                <LinkedInIcon onMouseEnter={()=>setLinkedIn("#0077B5")} onMouseLeave={()=>setLinkedIn("#fff")} style={{cursor:'pointer' , color:linkedIn}} />
                                <TwitterIcon onMouseEnter={()=>setTwitter("#0075B5")} onMouseLeave={()=>setTwitter("#fff")} style={{cursor:'pointer' , color:twitter}} />
                            </div>

                            <div>© Copyright 2025 SaleBuddy. All rights reserved</div>
                        </div>

                    </div>

                    <div style={{ height: '350px', background: '#fff', width: "1px" }}></div>

                    <div style={{ color: '#fff' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }} >Useful Links</div>

                        <div style={{ display: 'flex', fontWeight: 'bolder', fontSize: '0.9rem', gap: 20 }} >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                <div>About SaleBuddy</div>
                                <div>Help And Support</div>
                                <div>FAQs</div>
                                <div>Buying Guide</div>
                                <div>Return Policy</div>
                                <div>B2B Orders</div>
                                <div>Store Locator</div>
                                <div>E-Waste</div>
                                <div>Franchise Opportunity</div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} >
                                <div>Site Map</div>
                                <div>Careers At SaleBuddy</div>
                                <div>Terms of Use</div>
                                <div>Disclaimer</div>
                                <div>Privacy Policy</div>
                                <div>Unboxed</div>
                                <div>Gift Card</div>
                                <div>SaleBuddy E-Star</div>
                            </div>
                        </div>

                    </div>

                    <div style={{ height: '350px', background: '#fff', width: "1px"}}></div>


                    <div style={{ color: '#fff' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }} >PRODUCTS</div>

                        <div style={{ display: 'flex', fontWeight: 'bolder', fontSize: '0.9rem', gap: 20 }} >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: 150 }} >
                                <div>Televisions & Accessories</div>
                                <div>Home Appliances</div>
                                <div>Phones & Wearables</div>
                                <div>Computers & Tablets</div>
                                <div>Kitchen Appliances</div>
                                <div>Audio & Video</div>
                                <div>Health & Fitness</div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} >
                                <div>Grooming & Personal Care</div>
                                <div>Cameras & Accessories</div>
                                <div>Smart Devices</div>
                                <div>Gaming</div>
                                <div>Accessories</div>
                                <div>Top Brands</div>
                            </div>
                        </div>

                    </div>

                </div>
            }

            {matches ?
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '2%', justifyContent: 'center', gap: '3%', height: '600px', width: '90%' }} >

                    <div style={{ color: '#fff', width: '45%', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>

                        <div style={{ fontWeight: 'bold' }} >CONNECT WITH US</div>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '80%', height: 45, background: '#fff', borderRadius: 10, border: '1px solid #fff', padding: 2, paddingLeft: 10 }}  >

                            <input type="email" placeholder="Enter Email ID" style={{ width: "100%", height: '100%', outline: 'none', fontSize: '1rem', color: '#c5b8ba', border: '0px' }} />
                            <EastIcon style={{ color: "darkgray", marginRight: 10, fontSize: '1.2rem' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 40, width: '80%' }}>
                            <div style={{ width: '100%', paddingTop: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
                                <YouTubeIcon onMouseEnter={()=>setYoutube("#FF0000")} onMouseLeave={()=>setYoutube("#fff")} style={{cursor:'pointer' , color:youTube}} />
                                <FacebookIcon onMouseEnter={()=>setFacebook("#0077B5")} onMouseLeave={()=>setFacebook("#fff")} style={{cursor:'pointer' , color:facebook}} />
                                <InstagramIcon onMouseEnter={()=>setInstagram("#FC01C9")} onMouseLeave={()=>setInstagram("#fff")} style={{cursor:'pointer' , color:instagram}} />
                                <LinkedInIcon onMouseEnter={()=>setLinkedIn("#0077B5")} onMouseLeave={()=>setLinkedIn("#fff")} style={{cursor:'pointer' , color:linkedIn}} />
                                <TwitterIcon onMouseEnter={()=>setTwitter("#0075B5")} onMouseLeave={()=>setTwitter("#fff")} style={{cursor:'pointer' , color:twitter}} />
                            </div>


                        </div>

                    </div>

                    <div style={{ display: 'flex', marginTop: '50px' }} >
                        <div style={{ color: '#fff' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }} >Useful Links</div>

                            <div style={{ display: 'flex', fontWeight: 'bolder', fontSize: '0.9rem', gap: 20 }} >
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                    <div>About SaleBuddy</div>
                                    <div>Help And Support</div>
                                    <div>FAQs</div>
                                    <div>Buying Guide</div>
                                    <div>Return Policy</div>
                                    <div>B2B Orders</div>
                                    <div>Store Locator</div>
                                    <div>E-Waste</div>
                                    <div>Franchise Opportunity</div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} >
                                    <div>Site Map</div>
                                    <div>Careers At SaleBuddy</div>
                                    <div>Terms of Use</div>
                                    <div>Disclaimer</div>
                                    <div>Privacy Policy</div>
                                    <div>Unboxed</div>
                                    <div>Gift Card</div>
                                    <div>SaleBuddy E-Star</div>
                                </div>
                            </div>

                        </div>

                        <div style={{ height: '100%', background: '#fff', marginRight: '30px', width: "0.05%", borderRadius: '50%' }}></div>


                        <div style={{ color: '#fff' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }} >PRODUCTS</div>

                            <div style={{ display: 'flex', fontWeight: 'bolder', fontSize: '0.9rem', gap: 20 }} >
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: 150 }} >
                                    <div>Televisions & Accessories</div>
                                    <div>Home Appliances</div>
                                    <div>Phones & Wearables</div>
                                    <div>Computers & Tablets</div>
                                    <div>Kitchen Appliances</div>
                                    <div>Audio & Video</div>
                                    <div>Health & Fitness</div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} >
                                    <div>Grooming & Personal Care</div>
                                    <div>Cameras & Accessories</div>
                                    <div>Smart Devices</div>
                                    <div>Gaming</div>
                                    <div>Accessories</div>
                                    <div>Top Brands</div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div style={{ color: "#fff", fontSize: '0.9rem' }}>© Copyright 2025 SaleBuddy. All rights reserved</div>

                </div> : <div></div>

            }

        </div>

    )
}