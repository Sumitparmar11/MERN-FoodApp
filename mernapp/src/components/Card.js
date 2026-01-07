
import React, { useState, useRef, useEffect } from 'react'
import { useDispatchCart, useCart } from './ContextReducer'

const Card = ({ foodItem, options }) => {
  const dispatch = useDispatchCart()
  const data = useCart()
  const priceRef = useRef()

  const priceOptions = Object.keys(options)

  const [qty, setQty] = useState(1)
  const [size, setSize] = useState("")

  const finalPrice = qty * parseInt(options[size] || 0)

  const handleCart = () => {
    let existingItem = null

    for (const item of data) {
      if (item.id === foodItem._id && item.size === size) {
        existingItem = item
        break
      }
    }

    if (existingItem) {
      dispatch({
        type: "UPDATE",
        id: foodItem._id,
        size: size,
        qty: qty,
        price: finalPrice
      })
      return
    }

    dispatch({
      type: "ADD",
      id: foodItem._id,
      name: foodItem.name,
      size: size,
      qty: qty,
      price: finalPrice
    })
  }

  useEffect(() => {
    setSize(priceRef.current.value)
  }, [])

  return (
    <div className="card mt-3" style={{ width: "18rem", maxHeight: "360px" }}>
      <img
        src={foodItem.img}
        className="card-img-top"
        alt="food"
        style={{ height: "150px", objectFit: "fill" }}
      />

      <div className="card-body">
        <h5 className="card-title">{foodItem.name}</h5>

        <div className="container w-100">

          <select
            className="m-2 bg-success text-white"
            onChange={e => setQty(parseInt(e.target.value))}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>

          <select
            className="m-2 bg-success text-white"
            ref={priceRef}
            onChange={e => setSize(e.target.value)}
          >
            {priceOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <span className="fs-5 ms-2">₹{finalPrice}/-</span>

          <hr />
          <button className="btn btn-success" onClick={handleCart}>
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  )
}

export default Card
