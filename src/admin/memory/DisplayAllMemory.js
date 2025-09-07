import { Grid2, FormControl, Select, MenuItem, InputLabel, TextField, Button, FormHelperText } from "@mui/material"
import MaterialTable from "@material-table/core"
import { useState, useEffect } from "react"
import { getData, postData } from "../../backendservices/FetchNodeServices"
import Swal from "sweetalert2"
import { useStyles } from "./DisplayAllMemoryCss"
import { Dialog, DialogContent, DialogActions } from "@mui/material";
import { useNavigate } from "react-router-dom";
//import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export default function DisplayAllProductVaient() {


    const navigate = useNavigate();
    const classes = useStyles();

    //backend data state
    const [serviceList, setServiceList] = useState([])
    const [brandList, setBrandList] = useState([])
    const [productList, setProductList] = useState([])
    const [productVarientList, setProductVarientList] = useState([])

    // current data state
    const [serviceId, setServiceId] = useState('')
    const [brandId, setBrandId] = useState('')
    const [productId, setProductId] = useState('')
    const [memoryid, setMemoryId] = useState('')
    const [ramsize, setRamsize] = useState('')
    const [romsize, setRomsize] = useState('')
    const [deals , setDeals] = useState('');

    // dailog box state
    const [open, setOpen] = useState(false)
    const [dailogstate, setDailogstate] = useState("");

    // fetech data from backend
    const fetchAllServices = async () => {
        var res = await getData("services/fetch_services");
        setServiceList(res.data);
    };
    const fetchBrandByService = async (service_id) => {
        var res = await postData("brands/fetch_brands_by_services", { serviceid: service_id });
        setBrandList(res.data);
    };
    const fetchProductByBrand = async (brand_id) => {
        var res = await postData("products/fetch_products_by_brands", { brandid: brand_id });
        setProductList(res.data);
    };
    const fetchAllProductVarient = async () => {
        var res = await getData("memory/fetch_memory");
        setProductVarientList(res.data);
    };

    // handle dropdown changes
    const handleServiceChange = (e) => {
        setServiceId(e.target.value);
        fetchBrandByService(e.target.value);
    };
    const handleBrandChange = (e) => {
        setBrandId(e.target.value);
        fetchProductByBrand(e.target.value);
    }

    // handle Dialog box functionality
    const handleOpenDailog = async (rowData, state) => {
        await fetchAllServices();
        await fetchBrandByService(rowData.serviceid);
        await fetchProductByBrand(rowData.brandid);
        setDailogstate(state);
        setServiceId(rowData.serviceid);
        setBrandId(rowData.brandid);
        setProductId(rowData.productid);
        setMemoryId(rowData.memoryid);
        setRamsize(rowData.ramsize)
        setRomsize(rowData.romsize)
        setDeals(rowData.deals);
        setOpen(true)
    }
    const handleCloseDailog = () => {
        setOpen(false)
    }

    // Edit Funtionality
    const handleSubmit = async () => {
        const data = {
            memoryid: memoryid,
            serviceid: serviceId,
            brandid: brandId,
            productid: productId,
            ramsize: ramsize,
            romsize: romsize
        }

        try {
            const response = await postData("memory/edit_memory", data)
            console.log(response)
            if (response.status) {
                Swal.fire({
                    icon: "success",
                    title: "Product Varient",
                    text: response.message,
                    toast: true
                })
            }
            await fetchAllProductVarient()
        }


        catch (error) {
            Swal.fire({
                icon: "success",
                title: "Product Color",
                text: error.response.data.message,
                toast: true
            })

        }

    }

    const handleDelete = async (memoryIdToDelete) => {
        var response = await postData('memory/delete_memory', { memoryid: memoryIdToDelete });

        if (response.status) {
            Swal.fire({
                icon: "success",
                title: "Product Variant",
                text: response.message,
                toast: true
            });

            await fetchAllProductVarient();
        }
    };




    const deleteUsingIcon = (rowData) => {

        Swal.fire({
            title: "Are You Sure To Delete Selected Product Varient?",
            showCancelButton: true,
            confirmButtonText: "Delete",

        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                handleDelete(rowData.memoryid);
            }
        });

    }
    const EditForm = () => {
        return (
            <div className={classes.root} >
                <div className={classes.box}>
                    <div className={classes.title}>
                        <div>
                            <img src="/logo.png" className={classes.logo_style} />
                        </div>
                        <div className={classes.title_style}>Edit Products Varient</div>
                        <div>
                            <img src="/report.png" className={classes.report_style} />
                        </div>
                    </div>

                    <div style={{ margin: 8 }}>
                        <form className={classes.form_box}>
                            <Grid2 container spacing={2}>

                                <Grid2 size={6}>
                                    <FormControl fullWidth>
                                        <InputLabel>Service</InputLabel>
                                        <Select
                                            value={serviceId}
                                            label="Service"
                                            onChange={handleServiceChange}
                                        >
                                            {serviceList.map((item) => (
                                                <MenuItem key={item.serviceid} value={item.serviceid}>{item.servicetype}{item.servicename}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid2>

                                <Grid2 size={6}>
                                    <FormControl fullWidth>
                                        <InputLabel>Brand</InputLabel>
                                        <Select
                                            label="Brand"
                                            value={brandId}
                                            onChange={handleBrandChange}
                                        >
                                            {brandList.map((item) => (
                                                <MenuItem key={item.brandid} value={item.brandid}>{item.brandname}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>


                                </Grid2>
                            </Grid2>

                            <div>
                                <FormControl fullWidth>
                                    <InputLabel id="product">Product</InputLabel>
                                    <Select label="Product" labelId="product" onChange={(e) => setProductId(e.target.value)} value={productId}>
                                        <MenuItem value="">Select Product</MenuItem>
                                        {productList.map((item) => (
                                            <MenuItem key={item.productid} value={item.productid}>
                                                {item.productname}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>

                            {/* Product Varient */}
                            <Grid2 container spacing={2}>
                                <Grid2 size={6}>
                                    <TextField
                                        label="Product Ram "
                                        variant="outlined"
                                        fullWidth
                                        value={ramsize}
                                        onChange={(e) => setRamsize(e.target.value)}
                                    />
                                </Grid2>
                                <Grid2 size={6}>
                                    <TextField
                                        label="Product Storage "
                                        variant="outlined"
                                        fullWidth
                                        value={romsize}
                                        onChange={(e) => setRomsize(e.target.value)}
                                    />
                                </Grid2>
                            </Grid2>

                            <Grid2 container spacing={2}>
                                <Grid2 size={6} className={classes.center}>
                                    <Button className={classes.button_style} variant="contained" onClick={handleSubmit}>
                                        Edit
                                    </Button>
                                </Grid2>

                                <Grid2 size={6} className={classes.center}>
                                   <Button className={classes.button_style} variant="contained" onClick={() => handleDelete(memoryid)}>

                                        DELETE
                                    </Button>
                                </Grid2>
                            </Grid2>
                        </form>
                    </div>

                </div>
            </div >

        );
    }

    // useEffect to fetch data
    useEffect(() => {
        fetchAllProductVarient()
    }, []);

    // table data component

    function displayAll() {
        return (
            <MaterialTable
                title="List Of Memory"
                columns={[
                    { title: 'ID', field: 'memoryid' },
                    { title: 'Service', render: rowData => rowData.servicetype + " " + rowData.servicename },
                    { title: 'Brand', field: 'brandname' },
                    { title: 'Product', field: 'productname' },
                    { title: 'Product Ram', field: 'ramsize' },
                    { title: 'Product Storage', field: 'romsize' }
                ]}
                data={productVarientList}
                actions={[
                    {
                        icon: 'edit',
                        tooltip: 'Edit Product varient',
                        onClick: (event, rowData) => handleOpenDailog(rowData, 'data')
                    },

                    {
                        icon: 'delete',
                        tooltip: 'Delete Product Varient',
                        onClick: (event, rowData) => deleteUsingIcon(rowData)
                    },

                    {
                        icon: 'add',
                        tooltip: 'Add Product Varient',
                        isFreeAction: true,
                        onClick: (event) => navigate('/Dashboard/memoryinterface')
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
                    {dailogstate == "data" ? EditForm() : ""}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDailog}>Close</Button>
                </DialogActions>
            </Dialog>

        </div>
    </div>)

}