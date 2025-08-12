import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await axios.post(import.meta.env.VITE_API_URL + '/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      nav('/dashboard');
    }catch(err){
      setErr(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='container mx-auto max-w-md mt-12 bg-white p-6 rounded shadow'>
      <h2 className='text-2xl mb-4'>Login</h2>
      {err && <div className='text-red-600 mb-2'>{err}</div>}
      <form onSubmit={submit} className='space-y-4'>
        <input className='w-full border p-2' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
        <input className='w-full border p-2' placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
        <button className='w-full bg-blue-600 text-white p-2 rounded'>Login</button>
      </form>
    </div>
  );
}
