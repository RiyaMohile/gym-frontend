import { useEffect, useState } from 'react';
import './App.css';
import Sidebar from './Components/Sidebar/sidebar';
import Dashboard from './Pages/Dashboard/dashboard';
import Home from './Pages/Home/home';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Member from './Pages/Member/member';
import GeneralUser from './Pages/GeneralUser/generalUser';
import MemberDetail from './Pages/Member Detail/memberDetail';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // default true so dashboard shows

  useEffect(() => {
    navigate('/dashboard'); // always redirect to dashboard first
  }, []);

  return (
    <div className="flex">
      {isLogin && <Sidebar />}
      <Routes>
        <Route path="/" element={<Dashboard />} /> {/* "/" goes to dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/member" element={<Member />} />
        <Route path="/specific/:page" element={<GeneralUser />} />
        <Route path="/member/:id" element={<MemberDetail />} />
        <Route path="/login" element={<Home />} /> {/* if you still want login page */}
      </Routes>
    </div>
  );
}

export default App;
