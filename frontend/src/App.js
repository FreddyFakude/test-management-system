import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import TMSLanding from './components/LandingPage';
import Login from './components/Login/login';
import UserProjects from './components/User/user_project';
import Admin from './components/Admin/admin';
import UserRegistration from './components/Admin/user_registration';
import AddUser from './components/Admin/add_user';
import SetPassword from './components/SetPassword'; 
import Dashboard from './components/User/dashboard';
import ProjectAssignment from './components/Admin/proj_assign';
import NewTest from './components/Admin/new_test';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TMSLanding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user_projects" element={<UserProjects />} />
        <Route path="/admin_dash" element={<Admin />} />
        <Route path="/user_reg" element={<UserRegistration />} />
        <Route path="/set-password" element={<SetPassword />} /> 
        <Route path="/add_user" element={<AddUser/>}/>
        <Route path="/user_dash" element={<Dashboard/>} />
        <Route path="/project_assignment" element={<ProjectAssignment/>} />
        <Route path="/new_test" element={<NewTest/>} />
      </Routes>
    </Router>
  );
}

export default App;
