import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Divider, Grid2, Paper } from '@mui/material';
import { serverURL } from '../../backendservices/FetchNodeServices';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import ServicesInterface from './../../admin/services/ServicesInterface';
import DisplayAllServices from './../../admin/services/DisplayAllServices';
import BrandsInterface from './../../admin/brands/BrandsInterface';
import DisplayAllBrands from './../../admin/brands/DisplayAllBrands';
import ProdductInterface from './../../admin/products/ProductInterface';
import DisplayAllProducts from './../../admin/products/DisplayAllProducts';
import ColorInterface from './../../admin/colors/ColorInterface';
import DisplayAllColors from './../../admin/colors/DisplayAllColors';
import MemoryInterface from './../../admin/memory/MemoryInterface.';
import DisplayAllMemory from './../../admin/memory/DisplayAllMemory';
import ProductDetailInterface from './../../admin/productdetail/ProductDetailInterface';
import DisplayAllProductDetail from './../../admin/productdetail/DisplayAllProductDetail';
import ProductPicture from './../../admin/pictures/ProductPicture';
import DisplayAllPicture from './../../admin/pictures/DisplayAllPicture';
import AdsInterface from './../../admin/Add/AdsInterface';
import DisplayAllAds from './../../admin/Add/DisplayAllAds';
import DisplayAllOrders from './../orders/DisplayAllOrders';
// import { useNavigate } from 'react-router-dom';

export default function DenseAppBar() {
  const navigate = useNavigate();
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">

          <Toolbar variant="dense">

            <Typography variant="h6" color="inherit" component="div">
              SalesBuddy
            </Typography>
          </Toolbar>

        </AppBar>

      </Box>
      <Grid2 container spacing={2} style={{ marginTop: 10 }}>
        <Grid2 size={2}>
          <Paper style={{ width: '90%', height: 'auto', margin: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 10 }}>
                <img src={`${serverURL}/images/profile.jpg`}
                  style={{ objectFit: 'cover', width: 90, height: 90, borderRadius: 60 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 10, flexDirection: 'column' }}>
                <div style={{ fontSize: 14, fontWeight: 'bold' }}>Dileep Rathore</div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>Drathour138@gmail.com</div>
                <div style={{ fontSize: 10, fontWeight: 700, marginTop: 4 }}>9516914139</div>
              </div>
              <Divider style={{ marginTop: 5, marginBottom: 5 }} />
              <div>
                <List dense sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>

                   <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard') }} >
                      <ListItemIcon>
                        <img src='/dashboard.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Dashboard' />
                    </ListItemButton>
                  </ListItem>

                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallservices') }} >
                      <ListItemIcon>
                        <img src='/ticket.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Services' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding onClick={() => { navigate('/Dashboard/displayallbrands') }} >
                    <ListItemButton>
                      <ListItemIcon>
                        <img src='/brands.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Brands' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallproducts') }} >
                      <ListItemIcon>
                        <img src='/user-interface.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Products' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallcolors') }} >
                      <ListItemIcon>
                        <img src='/color-palette.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Color' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallmemory') }}>
                      <ListItemIcon>
                        <img src='/phone.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Variant' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallproductdetail') }} >
                      <ListItemIcon>
                        <img src='/new-product.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='ProductDetail' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallpicture') }} >
                      <ListItemIcon>
                        <img src='/picture.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Images' />
                    </ListItemButton>
                  </ListItem>

                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallads') }} >
                      <ListItemIcon>
                        <img src='/slider.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Slides' />
                    </ListItemButton>
                  </ListItem>

                  <ListItem disablePadding>
                    <ListItemButton onClick={() => { navigate('/Dashboard/displayallorders') }} >
                      <ListItemIcon>
                        <img src='/orderhistory.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Order History' />
                    </ListItemButton>
                  </ListItem>


                  <ListItem disablePadding>
                    <ListItemButton>
                      <ListItemIcon>
                        <img src='/switch.png' style={{ width: 30 }} />
                      </ListItemIcon>
                      <ListItemText primary='Logout' />
                    </ListItemButton>
                  </ListItem>


                </List>
              </div>

            </div>

          </Paper>
        </Grid2>
        <Grid2 size={10}>
          <Routes>
            <Route path='/displayallservices' element={<DisplayAllServices />} />
            <Route path='/servicesinterface' element={<ServicesInterface />} />
            <Route path='/displayallbrands' element={<DisplayAllBrands />} />
            <Route path='/brandsinterface' element={<BrandsInterface />} />
            <Route path='/displayallproducts' element={<DisplayAllProducts />} />
            <Route path='/productinterface' element={<ProdductInterface />} />
            <Route path='/colorinterface' element={<ColorInterface />} />
            <Route path='/displayallcolors' element={<DisplayAllColors />} />
            <Route path='/memoryinterface' element={<MemoryInterface />} />
            <Route path='/displayallmemory' element={<DisplayAllMemory />} />
            <Route path='/productdetailInterface' element={<ProductDetailInterface />} />
            <Route path='/displayallproductdetail' element={<DisplayAllProductDetail />} />
            <Route path='/productpicture' element={<ProductPicture />} />
            <Route path='/displayallpicture' element={<DisplayAllPicture />} />
            <Route path='/adsinterface' element={<AdsInterface/>} />
            <Route path='/displayallads' element={<DisplayAllAds/>} />
            <Route path='/displayallorders' element={<DisplayAllOrders/>} />
            

          </Routes>
        </Grid2>
      </Grid2>

    </div>

  );
}