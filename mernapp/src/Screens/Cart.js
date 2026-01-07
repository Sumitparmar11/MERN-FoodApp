
import React from 'react'
import { useDispatchCart, useCart } from '../components/ContextReducer'
import trash from '../Images/trash.png'

const Cart = () => {
  const data = useCart()
  const dispatch = useDispatchCart()

  if (data.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center text-white fs-3"
        style={{ height: "60vh" }}
      >
        🛒 Your cart is empty
      </div>
    )
  }

  const handleCheckOut = async () => {
    const userEmail = localStorage.getItem("userEmail")

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/orderData",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            order_data: data,
            email: userEmail,
            order_date: new Date().toDateString()
          })
        }
      )

      const result = await response.json() 
      console.log("Order response:", result)

      if (result.success) {
        dispatch({ type: "DROP" })
        alert("Order placed successfully")
      } else {
        alert("Order failed")
      }

    } catch (err) {
      console.log("Checkout error:", err)
    }
  }

  const totalPrice = data.reduce((total, food) => total + food.price, 0)

  return (
    <div className="container mt-4">
      <div className="card shadow-lg bg-dark text-white rounded-4">
        <div className="card-header text-center fs-3 fw-bold text-success">
          Your Cart
        </div>

        <div className="card-body table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead className="text-success">
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Size</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {data.map((food, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{food.name}</td>
                  <td>{food.qty}</td>
                  <td>{food.size}</td>
                  <td>₹{food.price}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => dispatch({ type: 'REMOVE', index })}
                    >
                      <img src={trash} alt="delete" width="18" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card-footer d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Total: ₹{totalPrice}</h4>
          <button
            className="btn btn-success px-4 fw-bold"
            onClick={handleCheckOut}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
