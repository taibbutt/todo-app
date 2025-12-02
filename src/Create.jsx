import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function SimpleForm() {
  const [val, setValue] = useState({
    name: "",
    email: ""
  });
  const navigate=useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3000/users", val)
      .then((res) => 
      {
        console.log(res);
         alert("data added ")
         navigate('/')
      }
    )
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-full max-w-xs bg-white p-4 border rounded">
        <h3 className="text-base font-medium mb-3">Add User</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Enter Name"
            className="w-full border p-2 rounded text-sm"
            value={val.name}
            onChange={(e) => setValue({ ...val, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border p-2 rounded text-sm"
            value={val.email}
            onChange={(e) => setValue({ ...val, email: e.target.value })}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded text-sm"
          >
            Submit
          </button>

          <button type="button" className="mb-3 text-sm bg-gray-200 px-3 py-1 rounded">
            Back
          </button>
        </form>
      </div>
    </div>
  );
}
