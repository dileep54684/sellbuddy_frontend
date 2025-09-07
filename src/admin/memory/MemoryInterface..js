import { Grid2, TextField, Button, FormHelperText } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import useStyles from "./MemoryInterfaceCss";
import { getData, postData } from "../../backendservices/FetchNodeServices";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";


export default function MemoryInterface() {

  const [serviceid, setServiceId] = useState('');
  const [brandid, setBrandId] = useState('');
  const [productid, setProductId] = useState('');
  const [memoryid, setMemoryId] = useState('');
  const [ramsize, setRamSize] = useState('');
  const [romsize, setRomSize] = useState('');
  const [error, setError] = useState({});
  const [brandList, setBrandList] = useState([]);
  const [serviceList, setServicesList] = useState([]);
  const [productList, setProductsList] = useState([]);



  const classes = useStyles();
  const navigate = useNavigate();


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

    if (ramsize.length == 0) {
      err = true
      handleErrorMessage('colorcode', "Pls Insert Product Description")
    }

    if (romsize.length == 0) {
        err = true
        handleErrorMessage('colorcode', "Pls Insert Product Description")
      }

    if (err == false) {


      var body = {

        "serviceid": serviceid,
        "brandid": brandid,
        "productid": productid,
        "ramsize":ramsize,
        "romsize":romsize,
        

      }

      var result = await postData('memory/insert_memory', body);

      // alert(result.status);

      if (result.status) {
        Swal.fire({
          icon: "success",
          title: "services Register",
          text: result.message,
          toast: true

        });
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
    setRamSize('');
    setRomSize('');
  }



  return (
    <div className={classes.root} >
      <div className={classes.box}>
        <div className={classes.title}>
          <div>
            <img src="/logo.png" className={classes.logo_style} />
          </div>
          <div className={classes.title_style}>Add Model Memory</div>
          <div style={{ cursor: 'pointer' }} onClick={() => navigate('/Dashboard/displayallmemory')}>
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

            <Grid2 size={6}>
              <TextField error={error.ramsize} helperText={error.ramsize} onFocus={() => handleErrorMessage('ramsize', null)} fullWidth value={ramsize} onChange={(e) => { setRamSize(e.target.value) }} label="Ram Size" />
            </Grid2>

            
            <Grid2 size={6}>
              <TextField error={error.romsize} helperText={error.romsize} onFocus={() => handleErrorMessage('romsize', null)} fullWidth value={romsize} onChange={(e) => { setRomSize(e.target.value) }} label="Rom Size" />
            </Grid2>

            <Grid2 size={6} className={classes.center}>
              <Button onClick={handleClick} className={classes.button_style} variant="contained">
                Save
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

