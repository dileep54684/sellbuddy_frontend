import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShareIcon from '@mui/icons-material/Share';
import { useState } from 'react';
import { serverURL } from '../../../backendservices/FetchNodeServices';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme , useEffect} from '@mui/material/styles';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Slider from "react-slick";
import * as React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { GlobalStyles } from '@mui/material';


export default function ProductPicture({ selectedImage, single  }) {


    const theme = useTheme();
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const sliderRef = React.useRef();

    const imageToShow = selectedImage
        ? selectedImage
        : single
            ? `${serverURL}/images/${single}`
            : "/placeholder.jpg"; // ✅ fallback if nothing at all

    var data = {
        id: 1,
        images: `pd11.webp,pd12.webp,pd13.mp4,pd14.webp,pd15.mp4,pd16.webp` // example: includes videos and images
    };

    const images = data.images.split(',');

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        dots: true
    };

    const showImages = () => {
        return images.map((item, i) => {
            const isVideo = item.endsWith(".mp4") || item.endsWith(".webm") || item.endsWith(".ogg");

            return (
                <div key={i} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    {isVideo ? (
                        <div style={{marginTop:50}}>
                            <video
                            style={{ width: '70%', maxHeight: '500px', objectFit: 'contain', borderRadius: 8 }}
                            src={`${serverURL}/images/${item}`}
                            controls
                        />
                        </div>
                    ) : (
                        <img
                            style={{ width: '70%', maxHeight: '500px', objectFit: 'contain', borderRadius: 8 }}
                            src={`${serverURL}/images/${item}`}
                            alt={`media-${i}`}
                        />
                    )}
                </div>
            );
        });
    };

    if (extraLarge) {
        return (
            <div>
                <GlobalStyles styles={{
                    '.slick-dots': {
                        bottom: '-30px',
                        left: '-15%',
                        zIndex: 2
                    },
                }} />

                <div style={{
                    width: '100%',
                    paddingBottom: '50px',
                    height: medium ? 'auto' : '500px',
                    paddingLeft: medium ? '15%' : '150px',
                    paddingTop: medium ? '0px' : '70px',
                    flex: 1
                }}>
                    <Slider  {...settings} ref={sliderRef}>
                        {showImages()}
                    </Slider>
                </div>
            </div>
        );
    }

    // ➕ Handle large screens with single image/video
    const isVideoSelected = imageToShow.endsWith(".mp4") || imageToShow.endsWith(".webm") || imageToShow.endsWith(".ogg");

    return (
        <div style={{
            padding: 20,
            width: large ? '100%' : '400px',
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'end'
        }}>
            <div style={{ display: 'flex', width: '60px', gap: 15 }}>
                <FavoriteBorderIcon style={{ color: '#fff', paddingBottom: '10px' }} />
                <ShareIcon style={{ color: '#fff', paddingBottom: '10px' }} />
            </div>

            {isVideoSelected ? (
                <video
                    src={imageToShow}
                    style={{ width: '100%', height: '400px', objectFit: 'contain', borderRadius: 8 }}
                    controls
                />
            ) : (
                <img
                    src={imageToShow}
                    style={{ width: '100%', height: '400px', objectFit: 'contain' }}
                    alt="selected-media"
                />
            )}


            <div style={{width:'100%' , height:1 , background:'#fff' , marginTop:30}} >
            </div>

        </div>
    );
}
