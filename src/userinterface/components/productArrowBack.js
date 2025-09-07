import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';



export default function ProductArrowBack({arrowRef}){


    function handleBack()
    {
        arrowRef.current.slickPrev();
    }

    return (
         <div onClick={handleBack}  style={{position:'relative' , color:'#fff' , fontSize:'large'}}>
                <ChevronLeftIcon style={{ fontSize:32 , fontWeight:'bold'}} />
         </div>
    )

}