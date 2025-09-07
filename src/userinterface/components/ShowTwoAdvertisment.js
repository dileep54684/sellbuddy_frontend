import { postData } from "../../backendservices/FetchNodeServices"
import { useState, useEffect } from "react"
import { serverURL } from "../../backendservices/FetchNodeServices"
import { Padding } from "@mui/icons-material"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function ShowAdvertisment() {

    const theme = useTheme();
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const matches_sm = useMediaQuery(theme.breakpoints.down('sm'));
    const matches_md = useMediaQuery(theme.breakpoints.down('md'));

    const [ads, setAds] = useState([])

    const fetchAds = async () => {

        var response = await postData('userinterface/userinterface_fetch_ads', { imgno: 2 })
        if (response.status) {
            setAds(response.data)
        }
        else {
            alert(response.message)
        }
    }

    useEffect(() => {
        fetchAds()
    }, [])

    

    const showAds = () => {
        return ads.map((item, i) => {
            return (
                <div style={{ color: '#fff', width:'100%' ,borderRadius: '10px'}}>
                    <img style={{ width:'98%',  borderRadius: '10px' }} src={`${serverURL}/images/${item.images}`} />
                </div>
            )
        })
    }


    return (

        <div style={{ display: 'flex', marginLeft:matches_sm?'6px':'' , display: 'flex' , alignItems:'center', justifyContent:'center', flexDirection: 'column', width: '100%' }}>
        <div style={{ width: large ? "95%" : "1125px",  marginLeft:'-10px' , display: 'flex', justifyContent: 'start', alignItems: 'start', flexDirection: 'column' }}>
            <div style={{ fontSize: 22, fontWeight: 600, paddingTop: '20px', paddingBottom: '20px', color: '#fff' }}>{ads[0]?.description}</div>
            <div style={{display:'flex', gap:matches_sm?'10px':'' ,  flexDirection:matches_sm?'column':'row' , width:'101.1%'}}>
                 {showAds()}
            </div>
        </div>
        </div>
    )

}