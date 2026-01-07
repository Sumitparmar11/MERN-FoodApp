import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'
import { Link } from 'react-router-dom'
import img from '../Images/img1.png'
import imgtwo from '../Images/img2.png'
import imgthree from '../Images/img3.png'
const Home = () => {
    const [search, setSearch] = useState("")
    const [foodCat, setFoodCat] = useState([])
    const [foodItem, setFoodItem] = useState([])

    const loadData = async () => {
        let response = await fetch("http://localhost:5000/api/foodData", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            }
        })
        response = await response.json()
        // console.log(response[0], response[1])
        setFoodItem(response[0])
        setFoodCat(response[1])
    }

    useEffect(() => {
        loadData()
    }, [])

    return (
        <div>
            <Navbar />
            <div>
                <div id="carouselExampleIndicators" className="carousel slide" style={{ objectFit: "contain !important" }}>
                    <div className="carousel-inner" id='crousel'>
                        <div className='carousel-caption' style={{ zIndex: '10' }}>
                            <div className="d-flex justify-content-center">
                                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
                                {/* <button className="btn btn-success" type="submit">Search</button> */}
                            </div>
                        </div>
                        <div className="carousel-item active">
                            <img src={imgtwo} className="d-block w-100" alt='logo' style={{ filter: "brightness(40%)" }} />
                        </div>
                        <div className="carousel-item">
                            <img src={imgthree} className="d-block w-100" alt="..." style={{ filter: "brightness(40%)" }} />
                        </div>
                        <div className="carousel-item">
                            <img src={img} className="d-block w-100" alt="..." style={{ filter: "brightness(40%)" }} />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>

            </div>

            <div className="container">
                {foodCat.length > 0 ? (
                    foodCat.map((cat) => (
                        <div key={cat._id} className="mb-4">

                            <div className="fs-3 m-3">{cat.CategoryName}</div>
                            <hr className="my-3" />

                            <div className="row">
                                {foodItem.length > 0 ? (
                                    foodItem
                                        .filter(item => item.CategoryName === cat.CategoryName && (item.name.toLowerCase().includes(search.toLocaleLowerCase())))
                                        .map(item => (
                                            <div
                                                key={item._id}
                                                className="col-12 col-md-6 col-lg-3 mb-3"
                                            >
                                                <Card foodItem={item} options={item.options[0]}  />
                                            </div>
                                        ))
                                ) : (
                                    <div className="text-danger">No data found</div>
                                )}
                            </div>

                        </div>
                    ))
                ) : (
                    <div>No Categories Found</div>
                )}
            </div>

            <Footer />
        </div>
    );
}
export default Home