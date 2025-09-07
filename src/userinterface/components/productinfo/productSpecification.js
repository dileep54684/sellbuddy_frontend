import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function ProductSpecification() {

    const theme = useTheme();

    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const small = useMediaQuery(theme.breakpoints.down('sm'));

    const [show, setShow] = useState('')

    const [icon, setIcon] = useState('less')

    const closedetail = () => {
        if (show == '') {
            setShow('none');
            setIcon('more')
        }

        else {
            setShow('');
            setIcon('less')
        }
    }

    return (

        <div style={{ paddingLeft:20, paddingRight:20,  width:small?'84.1%':medium?'90%':extraLarge?'93%': '1155px', paddingTop:extraLarge?0:20, paddingBottom:extraLarge?0:20, marginBottom:0 , marginLeft:large?1:extraLarge?15:'',display: 'flex' ,flexDirection: 'column', gap: 20, marginTop: 20, borderRadius: 8, height: 'auto', border: '1px solid  rgba(18, 218, 168, 0.41)' }}>

            <div onClick={closedetail} style={{ display: 'flex', alignItems:'center' , justifyContent:'space-between' , width: '100%' }}>
                <div style={{ color: '#fff', width: '95% ', fontSize:small?18: 20, fontWeight: 800 }}>Specifications</div>
                {(icon == 'less') ?
                    <div  ><ExpandLessIcon style={{ cursor: 'pointer', color: '#fff', fontSize: 40 }} /></div>
                    : <div  ><ExpandMoreIcon style={{ cursor: 'pointer', color: '#fff', fontSize: 40 }} /></div>
                }
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' , display: show }} >

                <div >
                    <div style={{ color: '#fff' , fontSize:small?18: 22, fontWeight: 900 }}>Mobile Category</div>

                    <div style={{ color: '#fff',paddingTop:15, fontSize: 14, fontWeight: 700, width: '100%', display: 'flex', flexWrap: 'wrap' }}>
                        <div style={{ width: '45%', fontWeight: 500 }}>Mobile Type</div>
                        <div style={{ width: '45%', fontWeight: 500 }}>Mobile Design</div>
                        <div style={{ width: '45%', paddingTop:5, fontSize: 18 }}>Android SmartPhone</div>
                        <div style={{ width: '45%', fontSize: 18 }}>Touch</div>
                    </div>

                    <div style={{ width: '99%', marginTop:15, height: 1, background: 'rgba(18, 218, 168, 0.41)' }}></div>

                </div>


                <div style={{paddingTop:20}}>
                    <div style={{  color: '#fff', fontSize:small?18 :22, fontWeight: 900 }}>Manufacturer Details</div>

                    <div style={{ color: '#fff',  paddingTop:15,fontSize: 14, fontWeight: 700, width: '100%', display: 'flex', flexWrap: 'wrap' }}>
                        <div style={{ width: '30%', fontWeight: 500 }}>Brand</div>
                        <div style={{ width: '30%', fontWeight: 500 }}>Model Series</div>
                        <div style={{ width: '30%', fontWeight: 500 }}>Model Number</div>
                        <div style={{ width: '30%',paddingTop:5, fontSize:small?14: 18 }}>Vivo</div>
                        <div style={{ width: '30%',paddingTop:5, fontSize: small?14:18 }}>Y29</div>
                        <div style={{ width: '30%',paddingTop:5, fontSize: small?14:18 }}>PD2421BF</div>
                    </div>

                    <div style={{ width: '99%', marginTop:15, height: 1, background: 'rgba(18, 218, 168, 0.41)' }}></div>
                </div>


                <div style={{paddingTop:20}}>
                    <div style={{ color: '#fff', fontSize:small?18: 22, fontWeight: 900 }}>Product Dimensions (Open)</div>

                    <div style={{ color: '#fff', paddingTop:15, fontSize: 14, fontWeight: 700, width: '100%', display: 'flex', flexWrap: 'wrap' }}>
                        <div style={{ width: '30%', fontWeight: 500 }}>Dimensions In CM (WxDxH)</div>
                        <div style={{ width: '30%', fontWeight: 500 }}>Product Weight</div>
                        <div style={{ width: '30%', fontWeight: 500 }}>Dimensions In Inches (WxDxH)</div>
                        <div style={{ width: '30%',paddingTop:5, fontSize:small?14: 18 }}>7.61 x 0.81 x 16.57</div>
                        <div style={{ width: '30%',paddingTop:5, fontSize:small?14: 18 }}>0.198 Kg</div>
                        <div style={{ width: '30%',paddingTop:5, fontSize:small?14: 18 }}>3.00 x 0.32 x 6.52</div> 
                    </div>

                    <div style={{ width: '99%', marginTop:15, height: 1, background: 'rgba(18, 218, 168, 0.41)' }}></div>
                </div>

            </div>
        </div>

    )
}