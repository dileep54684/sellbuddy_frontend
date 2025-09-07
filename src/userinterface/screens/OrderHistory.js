import Header from "../components/Header";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { postData } from "../../backendservices/FetchNodeServices";

export default function OrderHistory() {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const key = Object.keys(user)[0];
    const mobileno = user[key]?.[0]?.mobileno;

    const [orderlist, setOrderList] = useState([]);

    const fetchOrders = async () => {
        if (!mobileno) return;
        var response = await postData(
            "order/userinterface_fetch_orders_by_mobileno",
            { mobileno }
        );

        if (response.status) {
            setOrderList(response.data);
        } else {
            alert(response.message);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [mobileno]);

    return (
        <div style={{}}>
            <Header />

            <div style={{width:'100%',paddingBottom:100 ,height:'auto', display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'column'}} >
                {/* Title */}

                <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-yellow-400 drop-shadow-lg">
                    My Orders History
                </h2>

                {/* Empty Orders */}
                {orderlist.length === 0 ? (
                    <div>
                        You haven’t placed any orders yet.
                    </div>
                ) : (
                    <div style={{width:1000, height:'auto', background:'#191919', borderRadius:10 }} >
                        <table  style={{ borderCollapse: 'collapse', width: '100%',  width:1000,color:'#00ffbfff' ,padding:10, border:'1px solid black',boxShadow:'0px 0px 10px gray', borderRadius:10}}>
                            <thead >
                                <tr style={{border:'2px solid white'}}>
                                    <th style={{ border: '2px solid white', padding: '8px' }}>Order ID</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }} >Product</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }} >Price</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }}>Offer Price</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }}>Qty</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }}>Amount</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }}>Delivery</th>
                                    <th style={{ border: '2px solid white', padding: '8px' }}>Payment</th>
                                </tr>
                            </thead>

                            <tbody style={{color:'#fff'}}>
                                {orderlist.map((order, index) => (
                                    <tr key={index} >
                                       
                                        <td style={{ border: '2px solid white', padding: '8px', color:'#00ffbfff' }}>
                                            #{order.orderid}
                                        </td>
                                        <td style={{ border: '2px solid white', padding: '8px' }}>{order.productname}</td>
                                        <td style={{ border: '2px solid white', padding: '8px' }}>₹{order.price}</td>
                                        <td style={{ border: '2px solid white', padding: '8px' }}>
                                            ₹{order.offerprice}
                                        </td>
                                        <td style={{ border: '2px solid white', padding: '8px' }}>{order.qty}</td>
                                        <td style={{ border: '2px solid white', padding: '8px' }}>
                                            ₹{order.amount}
                                        </td>
                                        <td style={{ border: '2px solid white', padding: '8px' }}>
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs md:text-sm font-semibold shadow-md 
                          ${order.deliverystatus === "Delivered"
                                                        ? "bg-green-500/90 text-white"
                                                        : "bg-yellow-400/90 text-black"
                                                    }`}
                                            >
                                                {order.deliverystatus}
                                            </span>
                                        </td>
                                        <td style={{ border: '2px solid white', padding: '8px', color:'#00ffbfff' }} className="px-6 py-4">
                                            {order.paymentstatus ? (
                                                <span>
                                                    Paid
                                                </span>
                                            ) : (
                                                <span>
                                                    Pending
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
}
