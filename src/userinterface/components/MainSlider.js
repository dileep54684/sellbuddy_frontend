import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {serverURL} from "../../backendservices/FetchNodeServices"
import  ArrowBack  from "./arrowBack";
import ArrowNext from "./arrowNext";
import { useRef } from "react";
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function MainSlider() {

    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    const sliderRef = useRef();

    var settings = {
        autoplay:true,
        autoplaySpeed:2000,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };

    var data = { id: 1, images: `   https://i.ibb.co/YTPZHp4D/b1.jpg,
        https://i.ibb.co/RpJ0h6hj/b2.jpg,
        https://i.ibb.co/qMyWt9cG/b3.jpg,
        https://i.ibb.co/QF8QV0fs/b4.jpg,
        https://i.ibb.co/zWZtFB47/b5.jpg,
        https://i.ibb.co/3YMB4rXg/b6.jpg,
        https://i.ibb.co/twxjLvVd/b7.jpg,
        https://i.ibb.co/RpCzZY5V/b8.jpg
        
        ` }

    var images = data.images.split(',');

   

    const showImages=()=>{
        return images.map((item,i)=>{
                 
            return <div>
                <img style={{width:'100%' ,objectFit:'cover'}} src={item}/>
            </div>
        })
    }


    return (
        <div style={{position:'relative'}} >
            
           {matches ? <></> :
           <ArrowBack  arrowRef={sliderRef} />
           }
           
           <Slider ref={sliderRef} {...settings}>
            {showImages()}
           
           </Slider>

            {matches ? <></> :
            <ArrowNext arrowRef={sliderRef} />
            }

        </div>
    )
}

