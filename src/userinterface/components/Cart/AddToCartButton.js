import { Button } from "@mui/material";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useEffect, useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

export default function AddToCartButton(props) {
    const [value, setValue] = useState(props.qty);
    useEffect(() => { setValue(props.qty); }, [props.qty]);
    const dispatch = useDispatch();
    const theme = useTheme();
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const isMeduium = useMediaQuery(theme.breakpoints.down('md'));
    const navigate = useNavigate();

    const handlePlus = () => {
        const plus = value + 1;
        setValue(plus);
        props.onChange(plus);
    };

    const handleMinus = () => {
        const minus = Math.max(0, value - 1);
        setValue(minus);
        props.onChange(minus);
    };

    const buynow = () =>{
        const plus = value + 1;
        setValue(plus);
        props.onChange(plus);
        navigate('/cart')
    }

    return (
        <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: isSmall ? 'column' : 'row',
            gap: 10,
            alignItems: 'center'
        }}>
            <Button  onClick={buynow} style={{ flex: 1, background: '#12DAA8', color: '#000', fontWeight: 600 }}>
                Buy Now
            </Button>

            {
                value === 0 ? (
                    <Button onClick={handlePlus} style={{ flex: 1, border: '1px solid #fff', color: '#fff' }}>
                        Add to Cart
                    </Button>
                ) : (
                    <div style={{
                        flex: 1,
                        display: 'flex',
                        border: '1px solid #fff',
                        borderRadius: 5,
                        overflow: 'hidden',
                        height: 35
                    }}>
                        <div onClick={handlePlus} style={btnPart}><AddIcon /></div>
                        <div style={btnPart}>{value}</div>
                        <div onClick={handleMinus} style={btnPart}><RemoveIcon /></div>
                    </div>
                )
            }
        </div>
    );
}

const btnPart = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    borderRight: '1px solid #fff',
    fontWeight: 600,
    color: '#fff'
};
