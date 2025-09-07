import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { useState } from 'react';


export default function ArrowBack({arrowRef}){

    const [arrowcolor , setArrowColor] = useState("#636e72");

    function handleBack()
    {
        arrowRef.current.slickPrev();
    }

    return (
         <div onClick={handleBack} onMouseEnter={()=> setArrowColor("#2d3436")} onMouseLeave={()=> setArrowColor('#636e72')} style={{display:'flex', justifyContent:'center', alignItems:'center', color:'#fff' ,width:50 , height:50, left:-2 ,borderTopRightRadius:5, borderBottomRightRadius:5  ,background:arrowcolor, position:"absolute", zIndex:2 ,top:300 }}>
                <ChevronLeftIcon style={{ fontSize:32 , fontWeight:'bold'}} />
            </div>
    )

}