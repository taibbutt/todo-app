import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';


export default function CrudListDesign() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/users")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

const handleDelete = (id) => {
  axios.delete('http://localhost:3000/users/' + id)
    .then(() => {
      alert('Deleted successfully');
       window.location.reload();
    })
    .catch((err) => { 
      console.log(err);
    });
};

const [searchTerm, setSearchTerm]=useState('');
const change=()=>{

}

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
  
  <div className="mb-4 h-4 px-2 py-3.5 flex gap-2  rounded-sm w-48">
    <div>
    <input
   onChange={(e) => setSearchTerm(e.target.value)}
    className="p-1 w-100 border rounded-b-sm" type="search" placeholder="search" />
    </div>
    <div 
    onClick={change}
    className=" pt-1 p-2.5 bg-green-600 text-white rounded-r-sm h-8.5">
      <SearchIcon/>
    </div>
  </div>
        {/* hellocd  */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Items Table</h2>
          <Link to='/create' className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700">
            Add +
          </Link>
        </div>

        <table className="w-full border rounded-lg overflow-hidden">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.filter((item)=>
            {
              return (searchTerm===""? item : item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.email.toLowerCase().includes(searchTerm.toLowerCase()))
              
            })
            .map((d) => (
              <tr key={d.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{d.id}</td>
                <td className="p-3">{d.name}</td>
                <td className="p-3">{d.email}</td>

                <td className="p-3 flex justify-center gap-2">
                  <Link
                    to={`/update/${d.id}`}
                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(d.id)}
                    className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-4 text-xs text-gray-400 text-center">
          Design only — table view
        </p>
      </div>
    </div>
  );
}
