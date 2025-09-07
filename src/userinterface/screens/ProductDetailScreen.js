import Header from "../components/Header"
import Footer from "../components/Footer"
import VerticalSlider from "../components/productpicture/verticalSlider"
import ProductPicture from "../components/productpicture/productPicture"
import { useEffect, useState } from "react"
import ProductInfo from "../components/productinfo/productinfo"
import ProductColor from "../components/productinfo/productcolor"
import ProductMemory from "../components/productinfo/productmemory"
import ProductFeature from "../components/productinfo/productfeature"
import ProductSpecification from "../components/productinfo/productSpecification"
import ProductOverview from "../components/productinfo/productOverview"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useParams } from "react-router-dom";
import { postData } from "../../backendservices/FetchNodeServices"
import ProductRam from "../components/productinfo/productram"
import AddToCartButton from '../components/Cart/AddToCartButton';
import { useDispatch, useSelector } from "react-redux";

export default function ProductDetailscreen() {

    const dispatch = useDispatch();
    const product = useSelector((state) => state.cart);
    const keys = Object.keys(product)
    const theme = useTheme();
    const params = useParams();
    const extraLarge = useMediaQuery(theme.breakpoints.down(1200));
    const large = useMediaQuery(theme.breakpoints.down('lg'));
    const medium = useMediaQuery(theme.breakpoints.down('md'));
    const small = useMediaQuery(theme.breakpoints.down('sm'));
    const [selectedImage, setSelectedImage] = useState(null);

    // const [productdetailsid, setProductDetailsId] = useState(params.productdetailsid)

    const [productData, setProductData] = useState({});
    const [productDataColor, setProductDataColor] = useState([]);
    const [productDataRam, setProductDataRam] = useState([]);
    const [productDataStorage, setProductDataStorage] = useState([]);
    const [productDataImages, setProductDataImages] = useState([]);
    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        setRefresh(prev => !prev);
    }, [extraLarge]);



    const fetchProductDetail = async () => {

        var response = await postData("userinterface/userinterface_fetch_products_by_id", { productdetailsid: params.productdetailsid })
        if (response.status == true) {
            setProductData(response.data)
        }
        else {
            alert("Database Error");
        }
    }

    const fetchProductColor = async () => {

        var response = await postData("userinterface/userinterface_fetch_productscolor_by_id", { productid: params.productid })
        if (response.status == true) {
            setProductDataColor(response.data) 
        }
        else {
            alert("Database Error");
        }
    }

    const fetchProductRam = async () => {

        var response = await postData("userinterface/userinterface_fetch_productram_by_id", { productid: params.productid })
        if (response.status == true) {
            setProductDataRam(response.data);
        }
        else {
            alert("Database Error");
        }
    }

    const fetchProductStorage = async () => {

        var response = await postData("userinterface/userinterface_fetch_productstorage_by_id", { productid: params.productid })
        if (response.status == true) {
            setProductDataStorage(response.data);
        }
        else {
            alert("Database Error");
        }
    }

    const fetchProductImages = async () => {

        var response = await postData("userinterface/userinterface_fetch_productimages_by_id", { productdetailsid: params.productdetailsid })
        if (response.status == true) {
            setProductDataImages(response.data);
        }
        else {
            alert("Database Error");
        }
    }

    useEffect(() => {
        fetchProductDetail();
        fetchProductColor();
        fetchProductRam();
        fetchProductStorage();
        fetchProductImages();
    }, [params]);


    const handleQtyChange = (v) => {

        var data = productData
        if (v == 0) {
            dispatch({ type: 'DEL_CART', payload: [data.productdetailsid, data] })
            setRefresh(!refresh)
        }
        else {
            data['qty'] = v;
            dispatch({ type: 'ADD_CART', payload: [data.productdetailsid, data] })
            setRefresh(!refresh)
        }
    }

    return (
        <div style={{ overflowX: 'hidden', background: '#191919', margin: 0, padding: 0, scrollbarWidth: 'none' }}>

            <Header />

            <div style={{ width: '100%', paddingTop: 20, justifyContent: 'center', flexDirection: 'column', display: 'flex', alignItems: 'center' }}>
                <div style={{ width: medium ? '100%' : '1200px', display: 'flex', flexDirection: medium ? 'column' : 'row' }}>
                    <VerticalSlider images={productDataImages} setSelectedImage={setSelectedImage} />
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItem: 'center', flexDirection: 'column' }}>
                        <ProductPicture single={productDataImages[0]?.picture}  selectedImage={selectedImage} />
                        <AddToCartButton qty={keys.includes(productData.productdetailsid + "") ? product[productData.productdetailsid].qty : 0} onChange={handleQtyChange} style={{ width: '90%' }} />
                    </div>
                    <div style={{ paddingLeft: small ? '10px' : extraLarge ? '25px' : 50, width: medium ? '100%' : 'none' }}>
                        <ProductInfo data={productData} />
                        <ProductColor color={productDataColor} productid={params.productid} defaultcolor={productData?.colorname} />
                        <ProductRam ram={productDataRam} defaultRam={productData?.ramsize} />
                        <ProductMemory rom={productDataStorage} defaultStorage={productData?.romsize} />
                        <ProductFeature feature={productData.productdescription} style={{ width: medium ? '100%' : 'none' }} />
                    </div>
                </div>

                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <ProductSpecification />
                </div>

                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <ProductOverview />
                </div>

            </div>

            <div>
                <Footer />
            </div>

        </div>
    )
}