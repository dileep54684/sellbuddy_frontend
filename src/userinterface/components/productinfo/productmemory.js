import { Button } from "@mui/material";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useEffect , useState } from "react";


export default function ProductMemory({ rom, defaultStorage }) {

    const theme = useTheme();
    const small = useMediaQuery(theme.breakpoints.down('sm'));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));

    const [romValue, setromValue] = useState(defaultStorage);

    useEffect(() => {
        setromValue(defaultStorage)
    }, [defaultStorage]);

    function handleRom(color){
        setromValue(color);
    }

    const showColor = () => {
        return rom.map((item) => {
           return (
                <div onClick={()=>handleRom(item.romsize)}>
                    <Button style={{ color:'#fff',  background:romValue==item.romsize?'#000':'transparent', borderColor:romValue==item.romsize?'rgb(0,255,208)':'rgba(18, 218, 168, 0.41)', width:small?'105px':'119px', height:'40px' , fontSize:10, wordSpacing:0}} variant="outlined">{item.romsize}</Button>
                </div>
            )
        })
    }


    return (
        <div style={{ paddingTop: 20, color: "#fff" }}>

            <div style={{ fontSize: 12, fontWeight: 'bold' }}>Ram Size</div>

            <div style={{ paddingTop: 20, display: 'flex', gap: 10 }}>{showColor()}</div>

        </div>
    )

}