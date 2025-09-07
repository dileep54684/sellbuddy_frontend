import logo from './logo.svg';
import './App.css';
import SignIn from './admin/admin_login/Signin';
import Dashboard from './admin/admin_login/Dashboard'
import Home from './userinterface/screens/Home';
import ProductScreen from './userinterface/screens/ProductScreen';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetailscreen from './userinterface/screens/ProductDetailScreen';
import Cart from './userinterface/screens/Cart';
import Checkout from './userinterface/screens/Checkout';
import OrderHistory from './userinterface/screens/OrderHistory';

function App() {
  return (
    <div style={{fontFamily:'Quicksand'}}>
         
      <Routes>  
       <Route path='/Signin' element={<SignIn />} />
       <Route path='/Dashboard/*' element={<Dashboard/>} />
       <Route path='/' element={<Home/>} />
       <Route path='/productlist/:searchtext' element={<ProductScreen/>}/>
       <Route path="/detail/:productdetailsid/:productid" element={<ProductDetailscreen />} />
       <Route path='/Cart' element={<Cart/>}/> 
       <Route path='/Checkout' element={<Checkout/>}/>
       <Route path='/OrderHistory' element={<OrderHistory/>}/>
       
      </Routes>

    </div>
  );
}

export default App;
