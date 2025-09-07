import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useState } from 'react';

export default function ArrowNext({arrowRef}){

     const [arrowcolor , setArrowColor] = useState("#636e72");

     function handleNext(){
        arrowRef.current.slickNext();
     }

    return (
         <div onClick={handleNext} onMouseEnter={()=> setArrowColor("#2d3436")} onMouseLeave={()=> setArrowColor('#636e72')} style={{display:'flex', justifyContent:'center', alignItems:'center', color:'#fff' ,width:50 , height:50,right:-2 , borderTopLeftRadius:5, borderBottomLeftRadius:5  ,background:arrowcolor, position:"absolute", zIndex:2 ,top:300 }}>
                <ChevronRightIcon style={{ fontSize:32 , fontWeight:'bold'}} />
            </div>
    )

}