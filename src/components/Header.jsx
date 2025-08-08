import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { clearUser } from '../redux/userSlice';
import api from '../services/axios';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async() => {
    try{
        await api.post('/auth/logout');
    dispatch(clearUser());
    navigate('/');
    }catch(err){
        console.log("Error with logout...",err)
    }
    
  };

  return (

    <header className="bg-black text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-semibold">SMTP Dashboard</h1>
      <button
        onClick={handleLogout}
        className="bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
