import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Header/Navbar';
import HomePage from './components/HomePage';
import AboutUs from './components/AboutUs';
import VolunteerForm from './components/VolunteerForm';

function App() {
    return (
        <div>
            <Routes>
                <Route path='/' element={<><Navbar /><HomePage /></>} />
                <Route path='/aboutus' element={<><Navbar /><AboutUs /></>} />
                <Route path='/volunteerform' element={<VolunteerForm />} />
            </Routes>
        </div>
    )
}

export default App
