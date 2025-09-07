import { Button } from "@mui/material";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useState, useEffect } from "react";
import { postData } from "../../../backendservices/FetchNodeServices";
import { useNavigate } from "react-router-dom";

export default function ProductColor({ color, defaultcolor, productid }) {

    const theme = useTheme();
    const navigate = useNavigate();
    const small = useMediaQuery(theme.breakpoints.down('sm'));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));
    const [productdetailsid, setProdutDetailsId] = useState('');


    const [colorValue, setColorValue] = useState(defaultcolor);


    useEffect(() => {
        setColorValue(defaultcolor)
    }, [defaultcolor], []);


    const fectchProductDetailsId = async (productid, colorid) => {
        var response = await postData("userinterface/userinterface_fetch_productdetailsid_by_colorid", { productid, colorid })
        console.log(response)
        if(response.status)
        {
            navigate(`/detail/${response?.data?.productdetailsid}/${productid}`)
        }

    }


    function handleColor(color, colorid) {
        setColorValue(color);
        fectchProductDetailsId(productid, colorid);

    }





    const showColor = () => {
        return color.map((item) => {
            return (
                <div onClick={() => { handleColor(item.colorname, item.colorid) }}>
                    <Button style={{ color: '#fff', background: colorValue == item.colorname ? '#000' : 'transparent', borderColor: colorValue == item.colorname ? 'rgb(0,255,208)' : 'rgba(18, 218, 168, 0.41)', width: small ? '105px' : '119px', height: '40px', fontSize: 10, wordSpacing: 0 }} variant="outlined">{item.colorname}</Button>
                </div>
            )
        })
    }


    return (
        <div style={{ paddingTop: 20, color: "#fff" }}>

            <div style={{ fontSize: 12, fontWeight: 'bold' }}>Brand Color</div>

            <div style={{ paddingTop: 20, display: 'flex', gap: 10 }}>{showColor()}</div>

        </div>
    )

}