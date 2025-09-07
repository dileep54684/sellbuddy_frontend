import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';



export default function ProductFeature({ feature }) {

    const theme = useTheme();
    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const small = useMediaQuery(theme.breakpoints.down('sm'));

    const showFeature = () => {
        return (
            <div dangerouslySetInnerHTML={{ __html: feature }} />
        )
    }

    return (

        <div>

            <div style={{ marginTop: 20, borderRadius: 8, color: '#fff', width: small ? '94%' : extraLarge ? '86%' : '568px', border: '1px solid rgba(18, 218, 168, 0.41)', height: 'auto' }}>

                {/* <div style={{ fontSize: 14, fontWeight: 'bold', paddingTop: 10, paddingLeft: 10 }}>Key Features</div> */}

                <div style={{ fontSize: 14, fontWeight: 600 }} >
                    <ul>
                        {showFeature()}
                    </ul>
                </div>

            </div>

            <div style={{ marginTop: 15, width: small ? '94%' : extraLarge ? '86%' : '568px', height: 2, borderRadius: 20, background: '#A3a3A3' }}></div>

        </div>
    )


}