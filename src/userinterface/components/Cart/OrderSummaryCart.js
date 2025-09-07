import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function OrderSummaryCart({ productData, open, setOpenDialog, openOtp, setOpenOtp, mobileNo, setMobileNo }) {

    const theme = useTheme();
    const totalPrice = productData?.reduce((p1, p2) => p1 + p2.price * p2.qty, 0);
    const totalOfferPrice = productData?.reduce((p1, p2) => p1 + p2.offerprice * p2.qty, 0);
    const totalSaving = totalPrice - totalOfferPrice;
    const isMeduium = useMediaQuery(theme.breakpoints.down('md'));
    var navigate = useNavigate();

    //    const user = useSelector((state) => state.user);

    var keys = 0
    let user
    try {

        user = JSON.parse(localStorage.getItem('user'))
        keys = Object.values(user)
    } catch (e) {

    }

    const handleCheckOut = () => {

        // alert(JSON.stringify(user));

        if (!user || Object.keys(user)?.length === 0) {
        setOpenDialog(true);
        }

        else{
            navigate('/checkout');
        }
    }


    return (
        <div style={{
            width: isMeduium ? '86.5%' : '100%',
            background: "#fff",
            padding: 20,
            borderRadius: 5,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            fontFamily: "sans-serif"
        }}>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>
                Order Summary (<span style={{ fontWeight: "bold" }}>{productData?.length} items</span>)
            </div>
            <div style={rowStyle}>
                <span>Original Price</span>
                <span>₹{totalPrice}.00</span>
            </div>
            <div style={rowStyle}>
                <span>Total Saving</span>
                <span>₹{totalSaving}.00</span>
            </div>
            <div style={{ width: '100%', height: 1, background: 'gray', marginBottom: 10 }}></div>
            <div style={{ ...rowStyle, fontWeight: 'bold' }}>
                <span>Final Price</span>
                <span>₹{totalOfferPrice}.00</span>
            </div>
            <button style={{
                marginTop: 20,
                width: "100%",
                backgroundColor: "#00ddaa",
                color: "#000",
                fontWeight: 600,
                fontSize: 16,
                padding: 10,
                borderRadius: 8,
                border: "none",
                cursor: "pointer"
            }} onClick={handleCheckOut} >
                Checkout
            </button>
        </div>
    );
}

const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 10,
    fontSize: 15
};
