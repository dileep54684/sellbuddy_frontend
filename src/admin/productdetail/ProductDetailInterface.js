import { Grid2, TextField, Button, FormHelperText } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import useStyles from "./ProductDetailInterfaceCss"
import { getData, postData } from "../../backendservices/FetchNodeServices";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export default function ColorInterface() {

  const [serviceid, setServiceId] = useState('');
  const [brandid, setBrandId] = useState('');
  const [productid, setProductId] = useState('');
  const [colorid, setcolorId] = useState('');
  const [colorcode, setColorCode] = useState('');
  const [error, setError] = useState({});
  const [brandList, setBrandList] = useState([]);
  const [serviceList, setServicesList] = useState([]);
  const [productList, setProductsList] = useState([]);
  const [colorList, setColorList] = useState([]);
  const [memoryid, setMemoryId] = useState('');
  const [memoryList, setMemoryList] = useState([]);
  const [ratings, setrating] = useState('')
  const [imei, setImei] = useState('')
  const [productstatus, setProductStatus] = useState('')
  const [price, setPrice] = useState('');
  const [offerprice, setOfferPrice] = useState('');
  const [membershipprice, setMemberShipprice] = useState('');
  const [productcondition, setProductCondition] = useState('');
  const [stock, setStock] = useState('');
  const [productdescription, setProductDescription] = useState('');
  const [image, setImage] = useState({ filename: '/brand.png', bytes: '' })
  const [video, setVideo] = useState({ filename: '/play.mp4', bytes: '' });
  const [warrenty, setWarrenty] = useState('');
  const [deals , setDeals] = useState('');

  const classes = useStyles();
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    setImage({ filename: URL.createObjectURL(e.target.files[0]), bytes: e.target.files[0] })
    // setBtnStatus(false);

  }

  const handleVideoChange = (e) => {
    setVideo({ filename: URL.createObjectURL(e.target.files[0]), bytes: e.target.files[0] })
    // setBtnStatus(false);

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

  const fetchAllColors = async (pid) => {

    // alert(bid);

    var response = await postData('colors/fetch_color_by_products', { productid: pid });

    setColorList(response.data)
  }



  const fillcolors = () => {
    return (
      colorList.map((item) => {
        return (<MenuItem value={item.colorid}><div style={{height:20 , width:20, background:`${item.colorcode}` , borderRadius:'100%' , marginRight:10}}></div>{item.colorname}</MenuItem>)
      })
    )
  }


  const fetchAllmemory = async (pid) => {

    // alert(bid);

    var response = await postData('memory/fetch_memory_by_products', { productid: pid });

    setMemoryList(response.data)
  }



  const fillmemory = () => {
    return (
      memoryList.map((item) => {
        return (<MenuItem value={item.memoryid}>{item.ramsize} {item.romsize}</MenuItem>)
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

  const handleChangeProductId = (e) => {
    setProductId(e.target.value);
    fetchAllColors(e.target.value);
    fetchAllmemory(e.target.value);
    // alert(e.target.value);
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
      handleErrorMessage('productid', "Pls Insert ProductId")
    }

    if (colorid.length == 0) {
      err = true
      handleErrorMessage('colorid', "Pls Insert Product Color Id")
    }

    if (memoryid.length == 0) {
      err = true
      handleErrorMessage('productvarientid', "Pls Insert Product Varient Id")
    }

    if (imei.length == 0) {
      err = true
      handleErrorMessage('imei', "Pls Insert imei number")
    }

    if (productstatus.length == 0) {
      err = true
      handleErrorMessage('productstatus', "Pls Insert Product Status")
    }

    if (warrenty.length == 0) {
      err = true
      handleErrorMessage('warrenty', "Pls Insert Warrenty")
    }

    if (ratings.length == 0) {
      err = true
      handleErrorMessage('ratings', "Pls Insert Ratings")
    }

    if (price.length == 0) {
      err = true
      handleErrorMessage('price', "Pls Insert Price")
    }

    if (offerprice.length == 0) {
      err = true
      handleErrorMessage('offerprice', "Pls Insert offer Price")
    }

    if (membershipprice.length == 0) {
      err = true
      handleErrorMessage('membershipprice', "Pls Insert Member Ship Price")
    }

    if (productcondition.length == 0) {
      err = true
      handleErrorMessage('productcondition', "Pls Insert  Condition")
    }

    if (stock.length == 0) {
      err = true
      handleErrorMessage('stock', "Pls Insert Stock")
    }

    if (productdescription.length == 0) {
      err = true
      handleErrorMessage('productdescription', "Pls Insert Description")
    }

    if (image.bytes.length == 0) {
      err = true
      handleErrorMessage('image', "Pls Choose Picture First")
    }


    if (video.bytes.length == 0) {
      err = true
      handleErrorMessage('video', "Pls Choose Video ")
    }

    if(deals.length == 0){
      err = true
      handleErrorMessage('Deals', "Pls Choose Deal ")
    }

    if (err == false) {

      var formData = new FormData()
      formData.append('serviceid', serviceid)
      formData.append('brandid', brandid)
      formData.append('productid', productid)
      formData.append("memoryid", memoryid);
      formData.append("colorid", colorid)
      formData.append("imei", imei);
      formData.append("productstatus", productstatus);
      formData.append("warrenty", warrenty);
      formData.append("ratings", ratings);
      formData.append("price", price);
      formData.append("offerprice", offerprice);
      formData.append("membershipprice", membershipprice);
      formData.append("productcondition", productcondition);
      formData.append("stock", stock);
      formData.append("productdescription", productdescription);
      formData.append("image", image.bytes);
      formData.append("video", video.bytes);
      formData.append('deals',deals);

      var result = await postData('productdetail/insert_productdetails', formData)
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
    setcolorId('');
    setMemoryId('');
    setImei('');
    setProductStatus('');
    setWarrenty('');
    setrating('');
    setPrice('');
    setOfferPrice('');
    setMemberShipprice('');
    setProductCondition('');
    setStock('');
    setProductDescription('');
    setImage({ filename: '/brand.png', bytes: '' });
    setVideo({ filename: "/brand.png", bytes: '' });
    setError({});
    setDeals('');


  }


  const modules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
      [{ list: 'ordered' }, { list: 'bullet' }],        // lists
      ['link', 'image', 'video'],                       // media
      ['clean']                                         // remove formatting
    ],
  };

  const formats = [
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet',
    'link', 'image', 'video'
  ];



  return (
    <div className={classes.root} >
      <div className={classes.box}>
        <div className={classes.title}>
          <div>
            <img src="/logo.png" className={classes.logo_style} />
          </div>
          <div className={classes.title_style}>Add Product Detail</div>
          <div style={{ cursor: 'pointer' }} onClick={() => navigate('/Dashboard/displayallproductdetail')}>
            <img src="/report.png" className={classes.report_style} />
          </div>
        </div>

        <div style={{ margin: 8 }}>
          <Grid2 container spacing={1}>

            <Grid2 size={4}>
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

            <Grid2 size={4}>
              <FormControl fullWidth >
                <InputLabel>Brand Id</InputLabel>
                <Select onChange={handleChangeBrandId} value={brandid} label="Brand Id">
                  <MenuItem value="">Select Brands</MenuItem>
                  {fillBrands()}
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4}>
              <FormControl fullWidth >
                <InputLabel>Product Id</InputLabel>
                <Select value={productid} label="Product Id" onChange={handleChangeProductId}>
                  <MenuItem value="">Select Products</MenuItem>
                  {fillproducts()}
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4}>
              <FormControl fullWidth >
                <InputLabel>Color Id</InputLabel>
                <Select value={colorid} label="Color Id" onChange={(e) => setcolorId(e.target.value)} >
                  <MenuItem value="">Select Color</MenuItem>
                  {fillcolors()}
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4}>
              <FormControl fullWidth >
                <InputLabel>Memory </InputLabel>
                <Select value={memoryid} label="Memory Id" onChange={(e) => setMemoryId(e.target.value)} >
                  <MenuItem value="">Select memory</MenuItem>
                  {fillmemory()}
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4} >
              <FormControl fullWidth >
                <InputLabel>Deals</InputLabel>
                <Select value={deals} label="Memory Id" onChange={(e) => setDeals(e.target.value)} >
                  <MenuItem value="">Deals</MenuItem>
                  <MenuItem value="OHot Deals">Hot Deals</MenuItem>
                  <MenuItem value="Deals of The Day">Deals of The Day</MenuItem>
                  <MenuItem value="Summer Special">Summer Special</MenuItem>
                  <MenuItem value="Winter Special">Winter Special</MenuItem>
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4} >
              <TextField value={imei} error={error.imei} helperText={error.imei} onFocus={() => handleErrorMessage('imei', null)} label="IMEI" onChange={(e) => setImei(e.target.value)} fullWidth />
            </Grid2>

            <Grid2 size={4} >
              <FormControl fullWidth >
                <InputLabel>Product status</InputLabel>
                <Select value={productstatus} label="Memory Id" onChange={(e) => setProductStatus(e.target.value)} >
                  <MenuItem value="">Select Product Status</MenuItem>
                  <MenuItem value="Old">Old</MenuItem>
                  <MenuItem value="New">New</MenuItem>
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4} >
              <FormControl fullWidth >
                <InputLabel>Warrenty</InputLabel>
                <Select value={warrenty} label="Warranty" onChange={(e) => setWarrenty(e.target.value)} >
                  <MenuItem value="">Select Warranty</MenuItem>
                  <MenuItem value="1">1 Month</MenuItem>
                  <MenuItem value="2">2 Month</MenuItem>
                  <MenuItem value="3">3 Month</MenuItem>
                  <MenuItem value="4">4 Month</MenuItem>
                  <MenuItem value="5">5 Month</MenuItem>
                  <MenuItem value="6">6 Month</MenuItem>
                  <MenuItem value="7">7 Month</MenuItem>
                  <MenuItem value="8">8 Month</MenuItem>
                  <MenuItem value="9">9 Month</MenuItem>
                  <MenuItem value="10">10 Month</MenuItem>
                  <MenuItem value="11">11 Month</MenuItem>
                  <MenuItem value="12">12 Month</MenuItem>
                </Select>
              </FormControl>
            </Grid2>

            <Grid2 size={4} >
              <TextField value={ratings} error={error.ratings} helperText={error.ratings} onFocus={() => handleErrorMessage('ratings', null)} label="rating" onChange={(e) => setrating(e.target.value)} fullWidth />
            </Grid2>
            <Grid2 size={4} >
              <TextField value={price} error={error.price} helperText={error.price} onFocus={() => handleErrorMessage('price', null)} label="Price" onChange={(e) => setPrice(e.target.value)} fullWidth />
            </Grid2>
            <Grid2 size={4} >
              <TextField value={offerprice} error={error.offerprice} helperText={error.offerprice} onFocus={() => handleErrorMessage('offerprice', null)} label="Offer Price" onChange={(e) => setOfferPrice(e.target.value)} fullWidth />
            </Grid2>
            <Grid2 size={4} >
              <TextField value={membershipprice} error={error.membershipprice} helperText={error.membershipprice} onFocus={() => handleErrorMessage('membership', null)} label="membership" onChange={(e) => setMemberShipprice(e.target.value)} fullWidth />
            </Grid2>
            <Grid2 size={4} >
              <FormControl fullWidth >
                <InputLabel>Product status</InputLabel>
                <Select value={productcondition} label="Memory Id" onChange={(e) => setProductCondition(e.target.value)} >
                  <MenuItem value="">Select Product Condition</MenuItem>
                  <MenuItem value="Fair">Fair</MenuItem>
                  <MenuItem value="Good">Good</MenuItem>
                  <MenuItem value="Excelent">Excelent</MenuItem>
                </Select>
              </FormControl>
            </Grid2>
            <Grid2 size={4} >
              <TextField value={stock} error={error.stock} helperText={error.stock} onFocus={() => handleErrorMessage('stock', null)} label="Stock" onChange={(e) => setStock(e.target.value)} fullWidth />
            </Grid2>

            <Grid2 size={12} >

              <ReactQuill
                value={productdescription}
                onChange={setProductDescription}
                modules={modules}
                formats={formats}
              />

            </Grid2>

            <Grid2 size={2} style={{ display: 'flex', justifyContent: 'center', marginTop: 20, marginBottum: 20 }}>
              <img src={image.filename} className={classes.image_style} />
            </Grid2>


            <Grid2 size={4}>
              <div style={{ display: "flex", alignItem: "center", justifyContent: "center", height: 30, marginTop: 25, marginBottom: 10, flexDirection: "column" }}>
                <Button fullWidth onChange={handleImageChange} component="label" variant="outlined">
                  Upload
                  <input type="file" accept="images/*" hidden multiple />
                </Button>
                <div className={classes.helperTextStyle}>{error.picture}</div>
              </div>
            </Grid2>


            <Grid2 size={2} style={{ display: 'flex', justifyContent: 'center', marginTop: 20, marginBottum: 20 }}>
              <video src={video.filename} className={classes.image_style}  />
            </Grid2>

            <Grid2 size={4}>
              <div style={{ display: "flex", alignItem: "center", justifyContent: "center", height: 30, marginTop: 25, marginBottom: 10, flexDirection: "column" }}>
                <Button fullWidth onChange={handleVideoChange} component="label" variant="outlined">
                  Upload
                  <input type="file" accept="video/*" hidden multiple />
                </Button>
                <div className={classes.helperTextStyle}>{error.video}</div>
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

  );
}

