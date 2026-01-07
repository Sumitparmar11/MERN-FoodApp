import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function MyOrder() {
    const [orderData, setOrderData] = useState([]);

    const fetchMyOrder = async () => {
        try {
            const res = await fetch(
                "http://localhost:5000/api/auth/myOrderData", 
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: localStorage.getItem('userEmail')
                    })
                }
            );
            const data = await res.json();
            if (data.success && data.orderData) {
                setOrderData(data.orderData.order_data);
            }
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        fetchMyOrder();
    }, []);
    return (
        <div>
            <Navbar />
            <div className='container'>
                {orderData.length > 0 ? (
                    orderData.slice(0).reverse().map((order, index) => (
                        <div key={index} className='mb-5'>
                            <h4 className='text-center mt-4'>
                                {order[0].Order_date}
                            </h4>
                            <hr />
                            <div className='row'>
                                {order.slice(1).map((item, idx) => (
                                    <div key={idx} className='col-12 col-md-6 col-lg-3'>
                                        <div className="card mt-3" style={{ width: "16rem" }}>
                                            <div className="card-body">
                                                <h5>{item.name}</h5>
                                                <div className="d-flex justify-content-between">
                                                    <span>{item.qty} x {item.size}</span>
                                                    <span>₹{item.price}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <h3 className='text-center mt-5'>No Orders Found</h3>
                )}
            </div>
            <Footer />
        </div>
    );
}
