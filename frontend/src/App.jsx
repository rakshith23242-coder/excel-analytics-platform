import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

export default function App(){
  return (
    <div className='min-h-screen bg-gray-100'>
      <nav className='bg-white shadow p-4'>
        <div className='container mx-auto flex justify-between'>
          <Link to='/' className='font-bold'>MERN Excel Analytics</Link>
          <div>
            <Link to='/login' className='mr-4'>Login</Link>
            <Link to='/register'>Register</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path='/' element={<Dashboard/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
      </Routes>
    </div>
  );
}
