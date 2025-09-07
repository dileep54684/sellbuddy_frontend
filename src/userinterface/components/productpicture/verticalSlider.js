import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { serverURL } from "../../../backendservices/FetchNodeServices";
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';


export default function VerticalSlider({ setSelectedImage, images }) {

    const theme = useTheme();
    const small = useMediaQuery(theme.breakpoints.down('sm'));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));

    const sliderRef = React.useRef();

    const [bor, setBor] = React.useState("rgba(18, 218, 168, 0.41)")

    const handleScrollUp = () => {
        sliderRef.current?.slickPrev();
    };

    const handleScrollDown = () => {
        sliderRef.current?.slickNext();
    };


    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        vertical: true
    };


    const showImages = () => {
        return images.map((item, i) => {
            const isVideo = item.type === "video" || item.picture.endsWith(".mp4") || item.picture.endsWith(".webm");

            return (
                <div key={i} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 10 }}>
                    {isVideo ? (
                        <div
                            onClick={() => setSelectedImage(`${serverURL}/images/${item.picture}`)}
                            style={{
                                width: '6rem',
                                height: '6rem',
                                objectFit: 'cover',
                                border: `1px solid ${bor}`,
                                borderRadius: '8px',
                                background: '#191919',
                                display:'flex',
                                justifyContent:'center',
                                alignItems:'center',
                                
                            }}
                        >
                            <PlayCircleIcon style={{color:'#12DAA8' , fontSize:'50px'}} />
                        </div>
                    ) : (
                        <img
                            onClick={() => setSelectedImage(`${serverURL}/images/${item.picture}`)}
                            style={{
                                width: '6rem',
                                height: '6rem',
                                objectFit: 'cover',
                                border: `1px solid ${bor}`,
                                borderRadius: '8px',
                                background: '#191919'
                            }}
                            src={`${serverURL}/images/${item.picture}`}
                            alt={`preview-${i}`}
                        />
                    )}
                </div>
            );
        });
    };


    return (
        <div style={{ paddingTop: 20, width: "139px", height: 500, display: extraLarge ? "none" : "flex", background: '#191919', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

            <div onClick={handleScrollUp} style={{ marginLeft: '-40px', cursor: 'pointer' }}>
                <ExpandLessIcon style={{ color: '#fff', fontSize: '40px' }} />
            </div>

            <div style={{ width: '100%', flex: 1 }}>
                <Slider {...settings} ref={sliderRef}>
                    {showImages()}
                </Slider>
            </div>


            <div onClick={handleScrollDown} style={{ marginLeft: '-40px', cursor: 'pointer' }}>
                <ExpandMoreIcon style={{ color: '#fff', fontSize: '40px' }} />
            </div>


        </div>
    );
}
