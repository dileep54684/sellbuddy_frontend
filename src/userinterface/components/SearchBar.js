 import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function SearchBar()
{

   const navigate = useNavigate();

   const[text, setText] = useState('');

   

   const handleSearch=(e)=>{
      if(e.key=='Enter')
      {
         navigate(`/productlist/${text}`)
      }
   }

 return(
 <div style={{display:'flex',justifyContent:'center',alignItems:'center',width:'70%',height:38,background:'#fff',borderRadius:5,border:'1px solid #fff',padding:2, paddingLeft:10}}>
    <input onKeyDown={handleSearch} onChange={(e)=>setText(e.target.value) } type="text" placeholder="What are you looking for?" style={{width:'100%',  outline:'none',height:34,border: '0px solid'}} />
    <SearchRoundedIcon style={{color:'grey'}} />
 </div>
 )   
}

