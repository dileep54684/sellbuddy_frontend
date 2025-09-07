import { Grid2, TextField, Button, FormHelperText } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import {useStyles} from "./DisplayAllServiceCss";
import { getData, postData } from "../../backendservices/FetchNodeServices";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import MaterialTable from "@material-table/core";
import { serverURL } from "../../backendservices/FetchNodeServices";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";


export default function DisplayAllColors() {


    const navigate = useNavigate();
    const classes = useStyles();
  
    const [serviceid, setServiceId] = useState('')
    const [brandid, setBrandId] = useState('')
    const [productid, setProductId] = useState('')
    const [colorid, setColorId] = useState('')
    const [colorcode, setColorCode] = useState('')
    const [colorname, setColorName] = useState('');
    const [listcolors, setListColors] = useState([])
    const [open, setOpen] = useState(false)
    const [error, setError] = useState({})
    const [dailogstate, setDailogstate] = useState("");
    const [oldPicture, setOldPicture] = useState('');
    const [btnstatus, setBtnStatus] = useState(true);
    const [brandList, setBrandList] = useState([]);
    const [serviceList, setServicesList] = useState([]);
    const [productList, setProductsList] = useState([]);


    const fetchAllColors = async()=>{

        var response = await getData('colors/fetch_colors');

        setListColors(response.data);
        
    }

    useEffect(function(){
        fetchAllColors();
    },[]) 

     const fetchAllServices = async () => {
        var response = await getData('services/fetch_services')
        console.log("Services fetch response:", response);
        setServicesList(response.data);
      }
    
    
      useEffect(function () {
        fetchAllServices()
      }, [])
    
      const fillServices = () => {
    
        return (
          serviceList.map((item) => {
            return <MenuItem value={item.serviceid}>{item.servicetype} {item.servicename}</MenuItem>
          })
        )
      }
    
      const fetchAllBrands = async (sid) => {
    
        // alert(sid);
    
        var response = await postData('brands/fetch_brands_by_services', { serviceid: sid });
    
        setBrandList(response.data)
      }
    
    
    
      const fillBrands = () => {
        return (
          brandList.map((item) => {
            return (<MenuItem value={item.brandid}>{item.brandname}</MenuItem>)
          })
        )
      }
    
      const fetchAllProducts = async (bid) => {
    
        // alert(bid);
    
        var response = await postData('products/fetch_products_by_brands', { brandid: bid });
    
        setProductsList(response.data)
      }
    
    
    
      const fillproducts = () => {
        return (
          productList.map((item) => {
            return (<MenuItem value={item.productid}>{item.productname}</MenuItem>)
          })
        )
      }
    
    
      const handleChangeServiceId = (e) => {
        setServiceId(e.target.value)
    
        fetchAllBrands(e.target.value)
      }
    
      const handleChangeBrandId = (e) => {
        setBrandId(e.target.value);
        fetchAllProducts(e.target.value);
      }
    
      //   const fetchAllProducts= async()=>{
      //     var  response = await 
      //   }
    
    
    
      const handleErrorMessage = (label, errorMesseage) => {
        setError((prev) => ({ ...prev, [label]: errorMesseage }))
      }
    
      const handleClick = async () => {
    
        var err = false
        if (serviceid.length == 0) {
          err = true
          handleErrorMessage('serviceid', "Pls Insert ServiceId")
        }
    
        if (brandid.length == 0) {
          err = true
          handleErrorMessage('brandid', "Pls Insert BrandId ")
        }
    
        if (productid.length == 0) {
          err = true
          handleErrorMessage('productid', "Pls Insert productname")
        }
    
        if (colorcode.length == 0) {
          err = true
          handleErrorMessage('colorcode', "Pls Insert Product Description")
        }
    
    
        if (err == false) {
    
    
          var body = {
    
            "serviceid": serviceid,
            "brandid": brandid,
            "productid": productid,
            "colorcode": colorcode,
            "colorid":colorid,
            "colorname":colorname
    
          }
    
          var result = await postData('colors/edit_colors', body);
    
        //   alert(result.status);
    
          if (result.status) {
            Swal.fire({
              icon: "success",
              title: "services Register",
              text: result.message,
              toast: true
    
            });

            fetchAllColors();

          }
    
          else {
            Swal.fire({
              icon: "error",
              title: "services Register",
              text: result.message,
              toast: true,
            });
          }
        }
    
      }
    
      const handleReset = () => {
        setServiceId('');
        setBrandId('');
        setProductId('');
        setColorCode('');
      }
    


     const deleteUsingIcon = (rowData) => {
    
        setColorId(rowData.colorid)
    
        // alert(rowData.colorid);
    
        Swal.fire({
          title: "Are You Sure To Delete Selected Color?",
          showCancelButton: true,
          confirmButtonText: "Delete",
    
        }).then((result) => {
          /* Read more about isConfirmed, isDenied below */
          if (result.isConfirmed) {
            handleDelete(rowData.colorid);
          }
        });
    
      }
    
      const handleDelete = async (colorid) => {
    
        // alert(colorid);
        var body = { 'colorid': colorid }
        var response = await postData('colors/delete_colors', body);
    
        // alert(response.status);
    
        if (response.status) {
          Swal.fire({
            icon: "success",
            title: "services Register",
            text: response.message,
            toast: true
    
          });
    
          fetchAllColors()
        }
      }

      const handleOpenDailog =(rowData)=>{
        
        fetchAllBrands(rowData.serviceid);
        fetchAllProducts(rowData.brandid);
        setServiceId(rowData.serviceid);
        setBrandId(rowData.brandid);
        setProductId(rowData.productid);
        setColorId(rowData.colorid);
        setColorCode(rowData.colorcode);
        setColorName(rowData.colorname);
        setOpen(true)
      }

      const handleCloseDailog =()=>{
        setOpen(false);
      }

      const colorform = () =>{
        return (
            <div className={classes.root} >
              <div className={classes.box}>
                <div className={classes.title}>
                  <div>
                    <img src="/logo.png" className={classes.logo_style} />
                  </div>
                  <div className={classes.title_style}>Add New Colors</div>
                  <div style={{ cursor: 'pointer' }} onClick={() => navigate('/DisplayAllProducts')}>
                    <img src="/report.png" className={classes.report_style} />
                  </div>
                </div>
        
                <div style={{ margin: 8 }}>
                  <Grid2 container spacing={2}>
        
                    <Grid2 size={6}>
                      <FormControl fullWidth>
                        <InputLabel >Service Id</InputLabel>
                        <Select
                          value={serviceid}
                          label="Service Id"
                          onChange={handleChangeServiceId}
                        >
                          <MenuItem value="">Select Service</MenuItem>
                          {fillServices()}
                        </Select>
                      </FormControl>
        
                    </Grid2>
        
                    <Grid2 size={6}>
                      <FormControl fullWidth >
                        <InputLabel>Brand Id</InputLabel>
                        <Select onChange={handleChangeBrandId} value={brandid} label="Brand Id">
                          <MenuItem value="">Select Brands</MenuItem>
                          {fillBrands()}
                        </Select>
                      </FormControl>
                    </Grid2>
        
                    <Grid2 size={12}>
                      <FormControl fullWidth >
                        <InputLabel>Product Id</InputLabel>
                        <Select value={productid} label="Product Id" onChange={(e) => setProductId(e.target.value)}>
                          <MenuItem value="">Select Products</MenuItem>
                          {fillproducts()}
                        </Select>
                      </FormControl>
                    </Grid2>
        
                    <Grid2 size={12}>
                      <TextField error={error.colorcode} helperText={error.colorcode} onFocus={() => handleErrorMessage('colorcode', null)} fullWidth value={colorcode} onChange={(e) => { setColorCode(e.target.value) }} label="Color Code" />
                    </Grid2>


                    <Grid2 size={12}>
                      <TextField error={error.colorname} helperText={error.colorname} onFocus={() => handleErrorMessage('colorname', null)} fullWidth value={colorname} onChange={(e) => { setColorName(e.target.value) }} label="Color Name" />
                    </Grid2>
        
        
                    <Grid2 size={6} className={classes.center}>
                      <Button onClick={handleClick} className={classes.button_style} variant="contained">
                        Edit
                      </Button>
                    </Grid2>
        
                    <Grid2 size={6} className={classes.center}>
                      <Button onClick={handleReset} className={classes.button_style} variant="contained">
                        Reset
                      </Button>
                    </Grid2>
                  </Grid2>
                </div>
        
              </div>
            </div>
        
          );
        }
      
    

    
    

    function displayAll() {
        return (
          <MaterialTable
            title="List Of Colors"
            columns={[
              { title: 'ID', field: 'colorid' },
              { title: 'Service ', render: (rowData) => <div>{rowData.servicetype} {rowData.servicename}</div> },
              { title: 'Brand ', render: (rowData) => <div> {rowData.brandname}</div> },
              { title: 'Product', render :(rowData)=> <div>{rowData.productname}</div> },
              { title: 'Color Name', field:'colorname' },
              {
                      title: 'Colour',
                      field: 'colourcode',
                      render: (rowData) => (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 34,
                          height: 34,
                          borderRadius: 20,
                          border: '3px solid #0a3d62'
                        }}>
                          <div style={{
                            width: 30,
                            height: 30,
                            borderRadius: 15,
                            background:  `${rowData.colorcode}`
                          }} />
                        </div>
                      )
                    }

              
            ]}
            data={listcolors}
            actions={[
              {
                icon: 'edit',
                tooltip: 'Edit Services',
                onClick: (event, rowData) => handleOpenDailog(rowData)
              },
    
              {
                icon: 'delete',
                tooltip: 'Delete Services',
                onClick: (event, rowData) => deleteUsingIcon(rowData)
              },
    
              {
                icon: 'add',
                tooltip: 'Add Services',
                isFreeAction: true,
                onClick: (event) => navigate('/Dashboard/colorinterface')
              }
    
            ]}
          />
        )
      }


       return (<div className={classes.root}>
          <div className={classes.box}>
            {displayAll()}
            <Dialog open={open} onClose={handleCloseDailog}>
                   <DialogContent>
                     { colorform()}
                   </DialogContent>
                   <DialogActions>
                     <Button onClick={handleCloseDailog}>Close</Button>
                   </DialogActions>
                 </Dialog>
      
          </div>
        </div>)
    

       }