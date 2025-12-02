import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams,  Link ,useNavigate} from 'react-router-dom';

const Update = () => {
  const [val, setValue] = useState({
    name: '',
    email: ''
  });
  const { id } = useParams();
  const navigate=useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3000/users/${id}`)
      .then(res => setValue(res.data))  
      .catch(err => console.log(err));
  }, [id]);

  const handleSubmit = (event) => {
    event.preventDefault();
    axios.put(`http://localhost:3000/users/${id}`, val)
      .then(res => {
        console.log(res);
        alert("item updated check it")
        navigate('/');
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-full max-w-xs bg-white p-4 border rounded">
        <h3 className="text-base font-medium mb-3">Update User</h3>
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
            Update
          </button>

          <Link
          to='/'
            type="button"
            className="mb-3 text-sm bg-gray-200 px-3 py-1 rounded"
          >
            Back
          </Link>
        </form>
      </div>
    </div>
  )
}

export default Update;
