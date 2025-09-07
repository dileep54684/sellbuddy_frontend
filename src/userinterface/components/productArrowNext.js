import ChevronRightIcon from '@mui/icons-material/ChevronRight';



export default function ProductArrowNext({arrowRef}){


    function handleNext(){
        arrowRef.current.slickNext();
     }

    return (
         <div onClick={handleNext} style={{position:'relative' , color:'#fff' , fontSize:'large'}} >
                <ChevronRightIcon style={{ fontSize:32 , fontWeight:'bold'}} />
         </div>
    )

}