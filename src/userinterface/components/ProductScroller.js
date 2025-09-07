import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useRef } from "react";
import ProductComponent from "./ProductComponent";
import ProductArrowBack from "./productArrowBack";
import ProductArrowNext from "./productArrowNext";

export default function ProductScroller({ data, title }) {

   const sliderRef = useRef()
   const theme = useTheme();
   const large = useMediaQuery(theme.breakpoints.down('lg'));
   const matches_sm = useMediaQuery(theme.breakpoints.down('sm'));
   const matches_md = useMediaQuery(theme.breakpoints.down('md'));

   var settings = {
      autoplay: true,
      autoplaySpeed: 2000,
      infinite: true,
      speed: 500,
      slidesToShow: matches_sm ? 2 : large ? 3 : 4,
      slidesToScroll: 1,
      arrows: false

   };


   const showImages = () => {
      return data.map((item, i) => {
         return <ProductComponent item={item} />
      })

   }

   return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>



         <div style={{width: large ? "98%" : "1220px", paddingLeft: large ? "2%" : "0", margin: 'auto', paddingTop: '20px', paddingBottom: "20px" }}>

         <div style={{ marginLeft:'1%', color: '#fff', display: 'flex', fontSize: 26, paddingLeft:large?'':'2.2%' , fontWeight: 'bold', marginBottom: '2%', marginTop: '2%' }}>{title}</div>
           
            <div style={{ display: 'flex', flexDirection: 'row'}} >
               
               {large?<></>:
               <div  style={{ marginRight:'8px', display: 'flex', alignItems: 'center' }}>
               <ProductArrowBack arrowRef={sliderRef} /> 
            </div>}

            <div style={{ flex: 1, overflow: 'hidden' }}>
               <Slider ref={sliderRef} {...settings}>
                  {showImages()}
               </Slider>
            </div>

            {large?<></>:
            <div style={{ display: 'flex', alignItems: 'center', color: 'white' }}>
               <ProductArrowNext arrowRef={sliderRef} />
            </div>
            }
            </div>


         </div>








      </div>



   )
}