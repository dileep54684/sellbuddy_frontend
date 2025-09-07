import Header from "../components/Header"
import MainSlider from "../components/MainSlider"
import Footer from "../components/Footer"
import BrandSlider from "../components/BrandSlider"
import ProductComponent from "../components/ProductComponent"
import ProductScroller from '../components/ProductScroller';
import ServiceSlider from "../components/serviseSlider"
import { useEffect, useState } from 'react';
import { getData, postData } from "../../backendservices/FetchNodeServices"
import ShowAdvertisment from "../components/ShowAdvertisment"
import ShowTwoAdvertisment from "../components/ShowTwoAdvertisment"
import ShowFourAdvertisment from "../components/ShowFourAdvertisment"

export default function Home() {

    const [brandList, setBrandList] = useState([]);
    const [productList, setProductList] = useState([]);
    const [productListtwo, setProductListTwo] = useState([]);
    

    const fetchBrands = async () => {

        var response = await getData('userinterface/userinterface_fetch_brands');

        if (response.status) {
            setBrandList(response.data)
        }
        else {
            alert(response.message);
        }
    }

    useEffect(() => {
        fetchBrands()
    }, [])

    const fetchProducts = async (status) => {

        var response = await postData('userinterface/userinterface_fetch_products', { status });

        if (response.status) {
            setProductList(response.data)
        }
        else {
            alert(response.message);
        }
    }


    const fetchProductsTwo = async (statustwo) => {
        var response = await postData('userinterface/userinterface_fetch_products', { status: statustwo });
        if (response.status) {
            setProductListTwo(response.data)
        }
        else {
            alert(response.message);
        }
    }



    useEffect(() => {
        fetchBrands();
        fetchProducts('OHot Deals');
        fetchProductsTwo('Summer Special');
    }, []);




    var data = [
        {
            productdetailid: 1,
            productname: "Vivo T3 5G(6GB RAM, 128GB, Light Green)",
            variant: "256 GB",
            color: "Teal",
            image: "https://i.ibb.co/ccv1fdRB/product1.webp",
            ratings: 5,
            reviews: 100,
            price: 19999.0,
            offer: '24,999.0',
        },
        {
            productdetailid: 1,
            productname: "Realme 14x 5G (6GB RAM, 128GB, Golden Glow)",
            variant: "128 GB",
            color: "Teal",
            image: "https://i.ibb.co/C5WPbwtC/realme.webp",
            ratings: 1,
            reviews: 900,
            price: 14999.0,
            offer: '19,999.0',
        },
        {
            productdetailid: 1,
            productname: "Nothing CMF Phone 1 5G (6GB RAM, 128GB, Black)",
            variant: "128 GB",
            color: "Teal",
            image: "https://i.ibb.co/RT306fm6/nothing.webp",
            ratings: 5,
            reviews: 10,
            price: 21999.0,
            offer: '24,999.0',
        },
        {
            productdetailid: 1,
            productname: "Apple iPhone 16 (6GB RAM, 128GB, Orchid Pink)",
            variant: "128 GB",
            color: "Teal",
            image: "https://i.ibb.co/mrdNKNp2/iphone.png",
            ratings: 4,
            reviews: 50,
            price: 78000.0,
            offer: '70,000.0',
        },
        {
            productdetailid: 1,
            productname: "Redmi 13 5G (6GB RAM, 128GB, Orchid Pink)",
            variant: "128 GB",
            color: "Teal",
            image: "https://i.ibb.co/bygK1gc/redmi.webp",
            ratings: 2,
            reviews: 999,
            price: 16999.0,
            offer: '19,999.0',
        },
        {
            productdetailid: 1,
            productname: "Apple iPad 10th Generation Wi-Fi (10.9 Inch)",
            variant: "128 GB",
            color: "Teal",
            image: "https://i.ibb.co/84cyDq7d/ipad.webp",
            ratings: 3,
            reviews: 40,
            price: 34999.0,
            offer: '39,999.0',
        },
    ];



    return (
        <div style={{ overflowX: 'hidden', background: '#191919', margin: 0, padding: 0, scrollbarWidth: 'none' }}>



            <Header />
            <div>
                <MainSlider />
            </div>

            <div>
                <ServiceSlider />
            </div>

            <div>
                <ShowAdvertisment />
            </div>

            <div style={{ width: '100%' }}  >
                <ProductScroller data={productList} title="Hot Deals" />
            </div>

             <div>
                <ShowTwoAdvertisment />
            </div>
            
            <div style={{ width: '100%' }}  >
                <ProductScroller data={productListtwo} title="Summer Special Deals" />
            </div>

             <div>
                <ShowFourAdvertisment />
            </div>

            <div>
                <BrandSlider data={brandList} />
            </div>

            <div>
                <Footer />
            </div>

        </div>
    )

}