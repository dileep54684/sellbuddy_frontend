
import Footer from "../components/Footer";
import Header from "../components/Header";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CheckoutOrder from "../components/checkout/CheckoutOrder";
import ShippingInfo from "../components/checkout/ShippingInfo";
import ProfilePage from "../components/checkout/ProfilePage";
import Address from "../components/checkout/Address";
import Delivery from "../components/checkout/Delivery";
import GST from "../components/checkout/GST";
import Contact from "../components/checkout/Contact";
import CheckOutHeader from "../components/checkout/CheckOutHeader";
import SubmittedAddress from "../components/checkout/SubmittedAddress";
import { postData } from "../../backendservices/FetchNodeServices";
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
export default function Checkout() {
    var dispatch = useDispatch()
    const theme = useTheme();
    const md = useMediaQuery('(max-width:1300px)');
    const sm = useMediaQuery('(max-width:700px)');
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    const smatches = useMediaQuery(theme.breakpoints.down('sm'));
    const landscape = useMediaQuery('(max-height: 500px) and (min-width: 600px)');
    var navigate = useNavigate();
    const [refresh, setRefresh] = useState('')
    const [userAddress, setUserAddress] = useState([])

    // var product = useSelector((state) => state.cart)

    // var user = useSelector((state) => state.user)


    // var mobileno = Object.keys(user)[0]


    // var productData = Object.values(product)

    ////////////////////////// proudct

    var productData
    let product

    try {

        product = JSON.parse(localStorage.getItem('cart'))
        productData = Object.values(product)
    } catch (e) {

    }

    ///////////////////////////////////////////// user 

    var mobileno
    let user
    try {

        user = JSON.parse(localStorage.getItem('user'))
        mobileno = Object.keys(user)[0]
    } catch (e) {

    }
    

    const [title, setTitle] = useState('')
    const [firstName, setFirstName] = useState('')
    const [middleName, setMiddleName] = useState('')
    const [lastName, setLastName] = useState('')
    const [mobile, setMobile] = useState(mobileno)
    const [email, setEmail] = useState('')



    const [nickName, setNickName] = useState('')
    const [pin, setPin] = useState('')
    const [address, setAddress] = useState('')
    const [landmark, setLandmark] = useState('')
    const [area, setArea] = useState('')
    const [state, setState] = useState('')
    const [city, setCity] = useState('')
    const [gender, setGender] = useState(null)


    const handleSubmit = async () => {
        var res = await postData('userinterface/userinterface_user_address_submit', { emailid: email, mobileno: mobile, address, state, city, pincode: pin, landmark, username: `${title} ${firstName} ${middleName} ${lastName}`, gender, area, nickName })
        if (res.status) {
            alert('Submit')
            navigate('/checkout');
            await fetchUserAddress();
        }
        else {
            alert('Fail')
        }
    }

    const fetchUserAddress = async () => {
        var res = await postData('userinterface/userinterface_chk_address', { mobileno })
        if (res.status) {
            setUserAddress(res.data)
            dispatch({ type: 'ADD_USER', payload: [mobileno, res.data] })
        }


    }
    useEffect(function () {

        fetchUserAddress()
    }, [])

    return (<>
        <div style={{ width: '100%', height: '100%', background: ' #f9f9f9', fontFamily: '"Inter", sans-serif' }}>
            <div>
                <CheckOutHeader />
            </div>
            <div style={{ width: '100%', minHeight: 500, display: 'flex', flexDirection: md ? 'column' : '', marginTop: 25 }}>
                <div style={{ width: md ? '100%' : '65%', display: 'flex', flexDirection: 'column' }}>
                    {userAddress?.length == 0 ? <><ShippingInfo />
                        <ProfilePage title={title} setTitle={setTitle} firstName={firstName} setFirstName={setFirstName} middleName={middleName} setMiddleName={setMiddleName}
                            lastName={lastName} gender={gender} setGender={setGender} setLastName={setLastName} mobile={mobile} setMobile={setMobile} email={email} setEmail={setEmail}
                        />
                        <Address nickName={nickName} setNickName={setNickName} pin={pin} setPin={setPin} address={address} setAddress={setAddress} landmark={landmark} setLandmark={setLandmark} area={area} setArea={setArea} state={state} setState={setState} city={city} setCity={setCity} />
                        <Contact /></> :
                        <SubmittedAddress userAddress={userAddress} />}
                    <Delivery refresh={refresh} setRefresh={setRefresh} productData={productData} />
                    <GST />
                </div>
                <div style={{ width: md ? '100%' : '35%', }}>
                    <CheckoutOrder status={userAddress.length >= 1 ? true : false} handleSubmit={handleSubmit} userStatus={userAddress?.length} productData={productData} />
                </div>
            </div>
            <div>
                <Footer />
            </div>
        </div>
    </>)
}