import { postData } from "../../backendservices/FetchNodeServices"
import { useState, useEffect } from "react"
import { serverURL } from "../../backendservices/FetchNodeServices"
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function ShowAdvertisment() {
    const theme = useTheme();
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const matches_sm = useMediaQuery(theme.breakpoints.down('sm'));
    const matches_md = useMediaQuery(theme.breakpoints.down('md'));

    const [ads, setAds] = useState([])

    const fetchAds = async () => {
        var response = await postData('userinterface/userinterface_fetch_ads', { imgno: 4 })
        if (response.status) {
            setAds(response.data)
        } else {
            alert(response.message)
        }
    }

    useEffect(() => {
        fetchAds()
    }, [])

    const showAds = () => {
        return ads.map((item, i) => (
            <div key={i} style={{ color: '#fff', width: matches_sm ? '48%' : '23%', margin: '1%', borderRadius: '10px', overflow: 'hidden' }}>
                <img style={{ width: '100%', borderRadius: '10px', objectFit: 'cover' }} src={`${serverURL}/images/${item.images}`} alt="Ad" />
            </div>
        ));
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', width: '100%' }}>
            <div style={{ width: large ? "95%" : "1125px", marginLeft: '-10px', display: 'flex', justifyContent: 'start', alignItems: 'start', flexDirection: 'column' }}>
                <div style={{ fontSize: 22, fontWeight: 600, paddingTop: '20px', paddingBottom: '20px', color: '#fff' }}>
                    {ads[0]?.description}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', overflow: 'hidden', width: '100%', paddingBottom: '10px'
                }}>
                    {showAds()}
                </div>
            </div>
        </div>
    )
}
