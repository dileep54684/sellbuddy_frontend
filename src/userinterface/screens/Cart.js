import Header from "../components/Header";
import Footer from "../components/Footer";
import ApplyCouponCode from "../components/Cart/ApplyCouponCode";
import DisplayProductCart from "../components/Cart/DisplayProductCart";
import OrderSummaryCart from "../components/Cart/OrderSummaryCart";
import { useSelector } from "react-redux";
import { useState } from "react";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Login from "../components/login/login";
import OTPComponent from "../components/login/OTPComponent";

export default function Cart() {

    const [refresh, setRefresh] = useState(false);
    const [screen, setScreen] = useState('cart');

    const theme = useTheme();
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const isMedium = useMediaQuery(theme.breakpoints.down('md'));

    const [open, setOpenDialog] = useState(false)
    const [openOtp, setOpenOtp] = useState(false)
    const [otpValue, setOtpValue] = useState('')
    const [mobileNo, setMobileNo] = useState('');

    // const product = useSelector((state) => state.cart);

    // var keys;
    // var productData = []
    // try {
    //     const product = JSON.parse( localStorage.getItem('cart'))
    //     productData = Object.values(product)
    // }
    // catch (e) {

    // }

    var productData
    let product

    try {

        product = JSON.parse(localStorage.getItem('cart'))
        productData = Object.values(product)
    } catch (e) {

    }



    return (
        <div style={{ background: '#F9F9F9', margin: 0, padding: 0, scrollbarWidth: 'none' }}>
            <Header />

            <div style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                paddingTop: isSmall ? 20 : 50,
                paddingLeft: isSmall ? 10 : 0,
                paddingRight: isSmall ? 10 : 0,
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: isMedium ? 'column' : 'row',
                    width: isSmall ? '100%' : 1100,
                    gap: 30,
                    minHeight: 630,
                    paddingBottom: isMedium ? 30 : 20,
                }}>
                    {/* Left Column */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 35,
                        flex: 3
                    }}>
                        <ApplyCouponCode />
                        <DisplayProductCart refresh={refresh} setRefresh={setRefresh} productData={productData} />
                    </div>

                    {/* Right Column (Sticky only on large screens) */}
                    <div style={{
                        flex: 1,
                        paddingLeft: isMedium ? '0px' : 40,
                        position: isMedium ? 'relative' : 'sticky',
                        top: isMedium ? '0' : '20px',
                        alignSelf: isMedium ? 'unset' : 'flex-start',
                    }}>
                        <OrderSummaryCart productData={productData} open={open} setOpenDialog={setOpenDialog} openOtp={openOtp} setOpenOtp={setOpenOtp} mobileNo={mobileNo} setMobileNo={setMobileNo} />
                        <Login open={open}  setOpenDialog={setOpenDialog} openOtp={openOtp} setOpenOtp={setOpenOtp} mobileNo={mobileNo} setMobileNo={setMobileNo} otpValue={otpValue} setOtpValue={setOtpValue} />
                        <OTPComponent open={open} setOpenDialog={setOpenDialog} openOtp={openOtp} setOpenOtp={setOpenOtp} mobileNo={mobileNo} setMobileNo={setMobileNo} otpValue={otpValue} setOtpValue={setOtpValue} screen={screen} setScreen={setScreen} />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
