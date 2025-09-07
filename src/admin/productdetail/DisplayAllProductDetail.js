import { Grid2, TextField, Button, FormHelperText } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import useStyles from "./DisplayAllProductDetailCss";
import { getData, postData } from "../../backendservices/FetchNodeServices";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import MaterialTable from "@material-table/core";
import { serverURL } from "../../backendservices/FetchNodeServices";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export default function DisplayAllProductDetail() {

  const [serviceid, setServiceId] = useState('');
  const [brandid, setBrandId] = useState('');
  const [productid, setProductId] = useState('')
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
  const [video, setVideo] = useState({ filename: '/brand.png', bytes: '' });
  const [warrenty, setWarrenty] = useState('');
  const [listProductDetail, setListProductDetail] = useState([]);
  const [open, setOpen] = useState(false);
  const [productdetailsid, setProductDetailsId] = useState('');
  const [dialogState, setDailogstate] = useState('');
  const [btnStatus, setBtnStatus] = useState(true);
  const [deals, setDeals] = useState('');

  const classes = useStyles();
  const navigate = useNavigate();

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


  const handleImageChange = (e) => {
    setImage({ filename: URL.createObjectURL(e.target.files[0]), bytes: e.target.files[0] })
    // setBtnStatus(false);
    setBtnStatus(false);

  }

  const handleVideoChange = (e) => {
    setVideo({ filename: URL.createObjectURL(e.target.files[0]), bytes: e.target.files[0] })
    // setBtnStatus(false);
    setBtnStatus(false);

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
        return (<MenuItem value={item.colorid}>{item.colorcode}</MenuItem>)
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

  const fetchAllProductdetail = async () => {
    var response = await getData("productdetail/fetch_productDetail");
    setListProductDetail(response.data);

  }

  useEffect(function () {
    fetchAllProductdetail();
  }, [])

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

    if (deals.length == 0) {
      err = true
      handleErrorMessage('deals', "Pls Choose Deal")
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

    if (err == false) {
      var body = {
        serviceid: serviceid,
        brandid: brandid,
        productid: productid,
        memoryid: memoryid,
        colorid: colorid,
        imei: imei,
        productstatus: productstatus,
        warrenty: warrenty,
        ratings: ratings,
        price: price,
        offerprice: offerprice,
        membershipprice: membershipprice,
        productcondition: productcondition,
        stock: stock,
        productdescription: productdescription,
        productdetailsid: productdetailsid,
        deals: deals
      };




      var result = await postData('productdetail/edit_productdetails', body);


      if (result.status) {
        Swal.fire({
          icon: "success",
          title: "Product Updated Successfully",
          toast: true
        });
        fetchAllProductdetail(); // Refresh the list
        setOpen(false); // Close dialog
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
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

  const handleCloseDailog = () => {
    setOpen(false);
  }

  const deleteUsingIcon = (rowData) => {

    setProductDetailsId(rowData.productdetailsid)

    Swal.fire({
      title: "Are You Sure To Delete Selected Productdetail?",
      showCancelButton: true,
      confirmButtonText: "Delete",

    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        handleDelete(rowData.productdetailsid);
      }
    });

  }

  const handleDelete = async (productdetailsid) => {

    var body = { 'productdetailsid': productdetailsid }
    var response = await postData('productdetail/delete_productdetail', body);

    if (response.status) {
      Swal.fire({
        icon: "success",
        title: "services Register",
        text: response.message,
        toast: true

      });

      fetchAllProductdetail()
    }
  }


  const handleOpenDailog = (rowData, state) => {
    setDailogstate(state);
    fetchAllBrands(rowData.serviceid);
    fetchAllProducts(rowData.brandid);
    fetchAllColors(rowData.productid);
    fetchAllmemory(rowData.productid);
    setServiceId(rowData.serviceid);
    setBrandId(rowData.brandid);
    setProductId(rowData.productid);
    setcolorId(rowData.colorid);
    setMemoryId(rowData.memoryid);
    setImei(rowData.imei);
    setProductStatus(rowData.productstatus);
    setWarrenty(rowData.warrenty);
    setrating(rowData.ratings);
    setPrice(rowData.price);
    setOfferPrice(rowData.offerprice);
    setMemberShipprice(rowData.membershipprice);
    setProductCondition(rowData.productcondition);
    setStock(rowData.stock);
    setProductDescription(rowData.productdescription || ''); // Ensure this is set
    setProductDetailsId(rowData.productdetailsid); // Critical - set the ID
    setOpen(true);
    setImage({ filename: `${serverURL}/images/${rowData.picture}`, bytes: "" });
    setVideo({ filename: `${serverURL}/images/${rowData.video}`, bytes: "" });
    setDeals(rowData.deals);
  }


  const productdetailform = () => {
    return (
      <div className={classes.root} >
        <div className={classes.box}>
          <div className={classes.title}>
            <div>
              <img src="/logo.png" className={classes.logo_style} />
            </div>
            <div className={classes.title_style}>Add Product Detail</div>
            <div style={{ cursor: 'pointer' }} onClick={() => navigate('/DisplayAllProductDetail')}>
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

              <Grid2 size={4}>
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
                <InputLabel>Product Condition</InputLabel>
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
      </div >

    )
}

const handleClickimagesave = async () => {

  var formData = new FormData();
  formData.append("productdetailsid", productdetailsid);
  formData.append("image", image.bytes);
  formData.append("video", video.bytes);

  var result = await postData('productdetail/edit_icons', formData);
  if (result.status) {
    Swal.fire({
      icon: "success",
      title: "services Register",
      text: result.message,
      toast: true
    });
    fetchAllProductdetail()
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

const pictureform = () => {
  return (
    <div className={classes.root} >
      <div className={classes.box}>
        <div className={classes.title}>
          <div>
            <img src="/logo.png" className={classes.logo_style} />
          </div>
          <div className={classes.title_style}>Add Product Detail</div>
          <div style={{ cursor: 'pointer' }} onClick={() => navigate('/DisplayAllProductDetail')}>
            <img src="/report.png" className={classes.report_style} />
          </div>
        </div>

        <div style={{ margin: 8 }}>
          <Grid2 container spacing={1}>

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
              <video src={video.filename} className={classes.image_style} controls />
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
              <Button disabled={btnStatus} onClick={handleClickimagesave} className={classes.button_style} variant="contained">
                Edit
              </Button>
            </Grid2>

            <Grid2 size={6} className={classes.center}>
              <Button disabled={btnStatus} onClick={handleReset} className={classes.button_style} variant="contained">
                Reset
              </Button>
            </Grid2>
          </Grid2>
        </div>

      </div>
    </div>

  )
}

function displayAll() {
  return (
    <MaterialTable
      title="Detail of Products"
      columns={[
        { title: 'ID', field: 'colorid' },
        { title: 'Service ', render: (rowData) => <div>{rowData.servicetype} {rowData.servicename}</div> },
        { title: 'Brand ', render: (rowData) => <div> {rowData.brandname}</div> },
        { title: 'Deal Type ', field :'deals' },
        { title: 'Product', render: (rowData) => <div>{rowData.productname}  {rowData.ramsize} {rowData.romsize}</div> },
        { title: 'Information', render: (rowData) => <div>{rowData.productstatus} {rowData.productcondition} {rowData.warrenty}-Months {rowData.ratings}-Star</div> },
        { title: 'Price', render: (rowData) => <div>₹{rowData.price} ₹{rowData.offerprice}  ₹{rowData.membershipprice}</div> },
        { title: 'Stock', render: (rowData) => <div>{rowData.stock}</div> },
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
                background: `${rowData.colorcode}`
              }} />
            </div>
          )
        },

        { title: 'Icon', render: (rowData) => <div style={{ cursor: 'pointer' }} ><img src={`${serverURL}/images/${rowData.picture}`} onClick={() => { handleOpenDailog(rowData, 'picture') }} style={{ width: 40, height: 40, borderRadius: 8 }} /></div> },

        { title: 'Video', render: (rowData) => <div style={{ cursor: 'pointer' }} ><video controls src={`${serverURL}/images/${rowData.video}`} onClick={() => { handleOpenDailog(rowData, 'picture') }} style={{ width: 40, height: 40, borderRadius: 8 }} /></div> },


      ]}
      data={listProductDetail}
      actions={[
        {
          icon: 'edit',
          tooltip: 'Edit Services',
          onClick: (event, rowData) => handleOpenDailog(rowData, 'edit')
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
          onClick: (event) => navigate('/Dashboard/productdetailinterface')
        }

      ]}
    />
  )
}


return (
  <div className={classes.root}>
    <div className={classes.box}>
      {displayAll()}
      <Dialog open={open} onClose={handleCloseDailog} style={{ width: 'full' }}>
        <DialogContent>
          {dialogState == 'edit' ? productdetailform() : pictureform()}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDailog}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  </div>
)



}