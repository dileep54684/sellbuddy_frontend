import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function ProductOverview() {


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

        <div style={{ paddingRight:20, paddingLeft:20 , width:small?'84.1%':medium?'90%':extraLarge?'93%': '1155px', paddingTop:large?0:'20px', paddingBottom:large?0:'20px', marginBottom:40 , marginLeft:large?1:extraLarge?15:'none', display: 'flex', flexDirection: 'column', gap: 20, marginTop: 20, borderRadius: 8, height: 'auto', border: '1px solid  rgba(18, 218, 168, 0.41)' }}>

            <div onClick={closedetail} style={{ display: 'flex', alignItems:'center' , justifyContent:'space-between' , width: '100%' }}>
                <div style={{ color: '#fff', width: '95% ', fontSize:small?18:20, fontWeight: 800 }}>OverView</div>
                {(icon == 'less') ?
                    <div  ><ExpandLessIcon style={{ cursor: 'pointer', color: '#fff', fontSize: 40 }} /></div>
                    : <div  ><ExpandMoreIcon style={{ cursor: 'pointer', color: '#fff', fontSize: 40 }} /></div>
                }
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' , display: show }} >

                <div style={{paddingBottom:30}}>
                    <div style={{ color: '#fff' , fontSize: 16, fontWeight: 900 }}>Seamless Performance</div>

                    <div style={{ color: '#fff',paddingTop:15, fontSize: 14, fontWeight: 700, width: '100%', display: 'flex', flexWrap: 'wrap' }}>
                        Designed for smooth and reliable performance, vivo Y29 6.68-inch 5G Smartphone ensures fast multitasking and efficient operation, keeping up with your lifestyle.
                    </div>

                </div>


                <div style={{paddingBottom:30}} >
                    <div style={{ color: '#fff' , fontSize: 16, fontWeight: 900 }}>Ample Storage</div>

                    <div style={{ color: '#fff',paddingTop:15, fontSize: 14, fontWeight: 700, width: '100%', display: 'flex', flexWrap: 'wrap' }}>
                    With 128GB of internal storage and 6GB RAM, this smartphone ensures plenty of space for your apps, files, and photos while maintaining smooth performance for your daily tasks.
                    </div>

                </div>


                <div style={{paddingBottom:30}} >
                    <div style={{ color: '#fff' , fontSize: 16, fontWeight: 900 }}>Versatile Camera Experience</div>

                    <div style={{ color: '#fff',paddingTop:15, fontSize: 14, fontWeight: 700, width: '100%', display: 'flex', flexWrap: 'wrap' }}>
                    The 50MP HD rear camera of this 6.68-inch smartphone captures every detail with stunning clarity. Plus, the AI Photo Enhance feature sharpens facial details, making every photo memorable. Furthermore, the 8MP front camera, combined with Aura Screen Light, ensures radiant selfies, even in low light.
                    </div>

                </div>
               
            </div>
        </div>

    )
}