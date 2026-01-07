import React, { useState } from "react";
import { Link } from "react-router-dom";
const Sign = () => {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    address: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/createuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({name:credentials.name,email:credentials.email,password:credentials.password,location:credentials.address})
    });

    const data = await response.json();
    console.log(data);
    if(!data.success){
        alert("Enter valid credentials")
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

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            name="name"
            value={credentials.name}
            type="text"
            className="form-control"
            placeholder="Enter name"
            onChange={onChange}
          />
        </div>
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
        <div className="mb-3">
          <label htmlFor="address">Address</label>
          <input
            name="address"
            value={credentials.address}
            type="text"
            className="form-control"
            placeholder="Enter address"
            onChange={onChange}
          />
        </div>
        <button type="submit" className="m-3 btn btn-primary">
          Submit
        </button>
        <Link to="/login" className="m-3 btn btn-danger">
          Already User
        </Link>
        <p>Once you compelete sign-up click to Already User</p>
      </form>
    </div>
  );
};

export default Sign;
