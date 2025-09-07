import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { serverURL } from "../../backendservices/FetchNodeServices";
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';


export default function BrandSlider({data}) {

    const theme = useTheme();
    const large = useMediaQuery(theme.breakpoints.down('lg'));


    const settings = {
        autoplay: true,
        autoplaySpeed: 5000,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: !large
    };

    

    

    const showImages = () => {
        return data.map((item, i) => (
            <div style={{display:'flex' , borderRadius:'10px' , background:'red' }}>
                <img
                    style={{borderRadius: '10px' , width:large?"90%": "13.5rem", height:large?"80%":"10.5rem", objectFit: "cover"}} src={`${serverURL}/images/${item.brandlogo}`}  />
            </div>
        ));
    };



    return (
        <div style={{ width:large?"98%":"1150px", paddingLeft:large?"2%":"0px", margin:'auto',  paddingTop:'20px' , paddingBottom:"20px" }}>
            <Slider {...settings}>{showImages()}</Slider>
        </div>
    );
}
