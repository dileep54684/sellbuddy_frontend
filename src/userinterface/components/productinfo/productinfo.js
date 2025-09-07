import StarIcon from '@mui/icons-material/Star';

export default function ProductInfo({data}){


    var discount = ((data.price - data.offerprice)*100)/data.price


    return (

        <div style={{ paddingTop:10, color:'#fff'}}>


            <div style={{fontWeight:'bold' , fontSize:'larger'}}>
                {data.productname}<span>(<span>{data.ramsize} Ram, {data.romsize}Storage</span><span>)</span></span>
            </div>

            <div style={{gap:5, paddingTop:10, display:'flex', color:'#00E9BF'}}>
                <div>{data.ratings}</div>
                <StarIcon style={{fontSize:18}} />
                <div>(<span>{data.ratings} </span><span>Ratings</span><span> & </span><span>3 </span><span>Reviews</span><span>)</span></div>

            </div>

            <div style={{paddingTop:10, fontWeight:'bold', fontSize:25}}>
                <div style={{display:'flex' , gap:10}}>
                    <div>&#8377;<span>{data.offerprice}</span></div>
                    <div style={{opacity:0.8 , fontSize:20}}>&#8377;<s >{data.price}</s></div>
                </div>
                <div style={{fontSize:18 , paddingBottom:5 , fontWeight:400}} >({discount.toFixed(2)}% Discount)</div>
                <div style={{fontSize:12 , fontWeight:'initial'}}>(Incl. all Taxes)</div>
            </div>



        </div>


    )
}