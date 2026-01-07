import React from 'react'
import img from '../Images/img1.png'
import imgtwo from '../Images/img2.png'
import imgthree from '../Images/img3.png'


const Crousel = () => {
    return (
        <div>
            <div id="carouselExampleIndicators" className="carousel slide" style={{objectFit:"contain !important"}}>
                <div className="carousel-inner" id='crousel'>
                    <div className='carousel-caption' style={{zIndex:'10'}}>
                        <form className="d-flex">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-success" type="submit">Search</button>
                        </form>
                    </div>
                    <div className="carousel-item active">
                        <img src={imgtwo} className="d-block w-100" alt='logo' style={{filter:"brightness(40%)"}} />
                    </div>
                    <div className="carousel-item">
                        <img src={imgthree} className="d-block w-100" alt="..." style={{filter:"brightness(40%)"}} />
                    </div>
                    <div className="carousel-item">
                        <img src={img} className="d-block w-100" alt="..." style={{filter:"brightness(40%)"}} />
                    </div>
                </div>
                {/* <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button> */}
            </div>

        </div>
    )
}

export default Crousel