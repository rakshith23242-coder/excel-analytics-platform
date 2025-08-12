import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    try{
      await axios.post(import.meta.env.VITE_API_URL + '/api/auth/register', { name, email, password });
      setMsg('Registered. Please login.');
      setTimeout(()=>nav('/login'),1000);
    }catch(err){
      setMsg(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className='container mx-auto max-w-md mt-12 bg-white p-6 rounded shadow'>
      <h2 className='text-2xl mb-4'>Register</h2>
      {msg && <div className='text-red-600 mb-2'>{msg}</div>}
      <form onSubmit={submit} className='space-y-4'>
        <input className='w-full border p-2' placeholder='Name' value={name} onChange={e=>setName(e.target.value)} />
        <input className='w-full border p-2' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
        <input className='w-full border p-2' placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
        <button className='w-full bg-green-600 text-white p-2 rounded'>Register</button>
      </form>
    </div>
  );
}
