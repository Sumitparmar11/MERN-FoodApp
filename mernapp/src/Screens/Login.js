import React, { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'
const Login = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  let navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/loginuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email: credentials.email, password: credentials.password })
    });


    const data = await response.json();
    console.log(data);
    if (!data.success) {
      alert("Enter valid credentials")
    }
    if (data.success) {
      localStorage.setItem("userEmail", credentials.email)
      localStorage.setItem("authToken", data.authToken)
      console.log(localStorage.getItem("authToken"))
      navigate('/')
    }
  };

  const onChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };
  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email">Email address</label>
          <input
            name="email"
            value={credentials.email}
            type="email"
            className="form-control"
            placeholder="Enter email"
            onChange={onChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password">Password</label>
          <input
            name="password"
            value={credentials.password}
            type="password"
            className="form-control"
            placeholder="Password"
            onChange={onChange}
          />
        </div>
        <button type="submit" className="m-3 btn btn-primary">
          Submit
        </button>
        <Link to="/signup" className="m-3 btn btn-danger">
          New User
        </Link>
      </form>
    </div>
  )
}

export default Login