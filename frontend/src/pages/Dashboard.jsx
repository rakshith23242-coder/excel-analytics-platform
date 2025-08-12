import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const api = import.meta.env.VITE_API_URL || '';

export default function Dashboard(){
  const [file,setFile]=useState(null);
  const [data,setData]=useState([]);
  const [uploads,setUploads]=useState([]);
  const nav = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) { nav('/login'); return; }
    fetchUploads();
  },[]);

  const fetchUploads = async ()=>{
    try{
      const token = localStorage.getItem('token');
      const res = await axios.get(api + '/api/uploads', { headers: { Authorization: 'Bearer ' + token } });
      setUploads(res.data);
    }catch(err){
      console.error(err);
    }
  };

  const submit = async (e)=>{
    e.preventDefault();
    if(!file) return alert('Choose a file');
    const form = new FormData();
    form.append('file', file);
    try{
      const token = localStorage.getItem('token');
      const res = await axios.post(api + '/api/uploads', form, { headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'multipart/form-data' } });
      setData(res.data.data || []);
      fetchUploads();
    }catch(err){
      alert(err.response?.data?.message || 'Upload failed');
    }
  };

  const logout = ()=>{ localStorage.removeItem('token'); nav('/login'); };

  return (
    <div className='container mx-auto p-6'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-2xl font-bold'>Dashboard</h1>
        <div>
          <button onClick={logout} className='bg-red-500 text-white px-3 py-1 rounded'>Logout</button>
        </div>
      </div>

      <div className='bg-white p-6 rounded shadow mb-6'>
        <h2 className='font-semibold mb-2'>Upload Excel File</h2>
        <form onSubmit={submit} className='flex gap-3'>
          <input type='file' accept='.xls,.xlsx' onChange={e=>setFile(e.target.files[0])} />
          <button className='bg-blue-600 text-white px-4 py-2 rounded'>Upload</button>
        </form>
      </div>

      <div className='grid grid-cols-2 gap-6'>
        <div className='bg-white p-6 rounded shadow'>
          <h3 className='font-semibold mb-4'>Latest Parsed Data Preview</h3>
          {data.length===0 ? <div className='text-gray-500'>No preview yet. Upload a file.</div> : (
            <div className='overflow-x-auto'>
              <table className='min-w-full divide-y divide-gray-200'>
                <thead className='bg-gray-50'>
                  <tr>
                    {Object.keys(data[0]).map((k)=> <th key={k} className='px-4 py-2 text-left text-sm font-medium text-gray-700'>{k}</th>)}
                  </tr>
                </thead>
                <tbody className='bg-white divide-y divide-gray-100'>
                  {data.map((row,i)=>(
                    <tr key={i}>
                      {Object.keys(row).map((k,idx)=>(
                        <td key={idx} className='px-4 py-2 text-sm'>{String(row[k])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className='bg-white p-6 rounded shadow'>
          <h3 className='font-semibold mb-4'>Your Uploads</h3>
          {uploads.length===0 ? <div className='text-gray-500'>No uploads yet.</div> : (
            <ul className='space-y-2'>
              {uploads.map(u=>(
                <li key={u._id} className='border p-3 rounded flex justify-between items-center'>
                  <div>
                    <div className='font-medium'>{u.originalName}</div>
                    <div className='text-sm text-gray-500'>Uploaded: {new Date(u.createdAt).toLocaleString()}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
