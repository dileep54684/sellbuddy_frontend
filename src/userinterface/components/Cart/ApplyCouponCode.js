import PercentIcon from '@mui/icons-material/Percent';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function ApplyCouponCode() {
    const theme = useTheme();
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const isMeduium = useMediaQuery(theme.breakpoints.down('md'));
    return (
        <div style={{ width: '100%' }}>
            <div style={{ fontSize: isSmall ? 18 : 22, fontWeight: 900, paddingBottom: 30 }}>
                Your Cart
            </div>

            <div style={{
                width: isMeduium?'83%': '98%',
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                height: 70,
                borderRadius: 5,
                background: '#fff',
                padding: '0 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap'
            }}>
                <div style={{ display: 'flex', gap: 15, alignItems: 'center' }}>
                    <div style={{
                        width: 25,
                        height: 25,
                        border: '2px solid #000',
                        borderRadius: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <PercentIcon style={{ fontSize: 15 }} />
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 18 }}>Apply Coupon</div>
                </div>
                <ChevronRightIcon />
            </div>
        </div>
    );
}
