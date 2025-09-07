import { Grid2, TextField, Button, FormHelperText } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import useStyles from "./ProductPictureCss"
import { getData, postData } from "../../backendservices/FetchNodeServices";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";



export default function ProductPicture() {

  const [serviceid, setServiceId] = useState('');
  const [brandid, setBrandId] = useState('');
  const [productid, setProductId] = useState('');
  const [productdetailsid, setProductDetailsId] = useState('');
  const [pictureid, setPictureId] = useState('');
  const [brandList, setBrandList] = useState([]);
  const [serviceList, setServicesList] = useState([]);
  const [productList, setProductsList] = useState([]);
  const [productDetailList, setProductDetailList] = useState([]);
  const [error, setError] = useState({});
  const [pictures, setPictures] = useState([]);



  const classes = useStyles();
  const navigate = useNavigate();

  const handleChangeServiceId = (e) => {
    setServiceId(e.target.value)

    fetchAllBrands(e.target.value)
  }

  const handleChangeBrandId = (e) => {
    setBrandId(e.target.value);
    fetchAllProducts(e.target.value);
  }

  const handleChangeProductId = (e) => {
    setProductId(e.target.value);
    fetchAllProductDetail(e.target.value)
  }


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
      handleErrorMessage('productid', "Pls Insert ProductId")
    }


    if (productdetailsid.length == 0) {
      err = true
      handleErrorMessage('productdetailsid', "Pls Insert ProductId")
    }

    if (pictures.bytes == 0) {
      err = true;
      handleErrorMessage('pictures', "Please upload an image");
    }


    if (err == false) {

      const formData = new FormData();
      formData.append('serviceid', serviceid);
      formData.append('brandid', brandid);
      formData.append('productid', productid);
      formData.append('productdetailsid', productdetailsid);

      pictures.forEach((pic) => {
        formData.append('pictures', pic.bytes);
      });



      var result = await postData('productpicture/insert_picture', formData)
      console.log(result);

      if (result.status) {
        Swal.fire({
          icon: "success",
          title: "Products Details Register Successfully",
          text: result.message,
          toast: true
        });
      }
      else {
        Swal.fire({
          icon: "error",
          title: "Products Register",
          text: result.message,
          toast: true
        });
      }
    }
  }


  const handleReset = () => {
    setServiceId('')
    setBrandId('')
    setProductId('')
    setProductDetailsId('');
    setError({});
    setPictures([]);

  }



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

  const fetchAllProductDetail = async (pid) => {

    var response = await postData('productdetail/fetch_productsdetail_by_products', { productid: pid });

    setProductDetailList(response.data)
  }



  const fillproductdetail = () => {
    return (
      productDetailList.map((item) => {
        return (<MenuItem value={item.productdetailsid}><div style={{width:20 , borderRadius:'100%', height:20 , background:`${item.colorcode}`, marginright:50}}></div>{item.colorname}</MenuItem>)
      })
    )
  }

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const images = files.map(file => ({
      filename: URL.createObjectURL(file),
      bytes: file
    }));
    setPictures(images);
  };


  return (
    <div className={classes.root} >
      <div className={classes.box}>
        <div className={classes.title}>
          <div>
            <img src="/logo.png" className={classes.logo_style} />
          </div>
          <div className={classes.title_style}>Add Product Images</div>
          <div style={{ cursor: 'pointer' }} onClick={() => navigate('/Dashboard/displayallpicture')}>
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

            <Grid2 size={6}>
              <FormControl fullWidth >
                <InputLabel>Product Id</InputLabel>
                <Select value={productid} label="Product Id" onChange={handleChangeProductId}>
                  <MenuItem value="">Select Products</MenuItem>
                  {fillproducts()}
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={6}>
              <FormControl fullWidth >
                <InputLabel>Product Detail Id</InputLabel>
                <Select value={productdetailsid} onChange={(e) => setProductDetailsId(e.target.value)} label="Product Detail Id " >
                  <MenuItem value="">Select ProductDetail</MenuItem>
                  {fillproductdetail()}
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={6} style={{ display: 'flex', justifyContent: 'center', marginTop: 20, marginBottum: 20 }}>
              {pictures.map((pic, index) => (
                <img key={index} src={pic.filename} className={classes.image_style} />
              ))}

            </Grid2>

            <Grid2 size={6}>
              <div style={{ display: "flex", alignItem: "center", justifyContent: "center", height: 30, marginTop: 25, marginBottom: 10, flexDirection: "column" }}>
                <Button fullWidth onChange={handleImageChange} component="label" variant="outlined">
                  Upload
                  <input type="file"  hidden multiple onChange={handleImageChange} />
                </Button>
                <div className={classes.helperTextStyle}>{error.picture}</div>
              </div>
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

  )

}