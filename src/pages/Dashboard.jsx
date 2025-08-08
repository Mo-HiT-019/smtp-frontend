import { useState, useEffect } from 'react';
import SmtpForm from '../components/SmtpForm';
import SmtpList from '../components/SmtpList';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../redux/userSlice';
import Header from '../components/Header';
import { ToastContainer } from 'react-toastify';


const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [records, setRecords] = useState([]);

  const fetchUser = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/me', {
        credentials: 'include', 
      });

      if (res.ok) {
        const user = await res.json();
        dispatch(setUser(user));


      } else {
        navigate('/'); 
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      navigate('/');
    }
  };

  const fetchRecords = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/smtp', {
        credentials: 'include',
      });
      const data = await res.json();
      setRecords(data);
    } catch (error) {

      console.error('Failed to fetch SMtP records:....', error);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchRecords();
  }, []);

  const user = useSelector((state) => state.user.user);

  console.log('User from the state...', user);

  return (
    <div>
      <Header/>
       <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">SMTP Config Dashboard</h1>
      <SmtpForm onSuccess={fetchRecords} />
      <hr className="my-6" />
      <SmtpList records={records} />
    </div>
    </div>
    
  );
};

export default Dashboard;
