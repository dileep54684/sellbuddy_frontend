import { Button } from "@mui/material";
import { serverURL } from '../../../backendservices/FetchNodeServices';
import Rating from '@mui/material/Rating';
import { useDispatch } from "react-redux";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function SingleCart({ refresh, setRefresh, item }) {
    const dispatch = useDispatch();
    const theme = useTheme();
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const isMeduium = useMediaQuery(theme.breakpoints.down('md'));


    const handleRemove = (item) => {
        dispatch({ type: 'DEL_CART', payload: [item.productdetailsid] });
        setRefresh(!refresh);
    };

    const saving = item.price - item.offerprice;

    return (
        <div style={{
            background: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            borderRadius: 5,
            width: isMeduium?'87%': '100%',
            display: 'flex',
            flexDirection: isSmall ? 'column' : 'row',
            gap: 20,
            padding: 20
        }}>
            <img src={`${serverURL}/images/${item.picture}`} width={150} alt={item.name} />

            <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{item.name} ({item.ramsize}GB RAM, {item.romsize}GB, {item.colorname})</div>
                <Rating size="small" value={4} readOnly style={{ color: '#12DAA8' }} />
                <div style={{ fontSize: 14, fontWeight: 700 }}>
                    <div>Standard Delivery by</div>
                    <div>27 June 2025 | ₹49</div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Button variant="outlined">Move To WishList</Button>
                    <Button variant="outlined" onClick={() => handleRemove(item)}>Remove</Button>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, alignItems: isSmall ? 'flex-start' : 'flex-end' }}>
                <div style={{ fontSize: 22, fontWeight: 700 }}>₹{item.offerprice}.00</div>
                <div style={{ fontSize: 14 }}>(Incl. all Taxes)</div>
                <div><s>MRP ₹{item.price}.00</s></div>
                <div style={{ fontSize: 14, color: 'grey' }}>(Save ₹{saving}.00)</div>
            </div>
        </div>
    );
}
