// client/src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header'; // <-- NEW
import ProtectedRoutes from './components/ProtectedRoutes';
import HomeScreen from './screens/HomeScreen'; // <-- NEW
import LoginScreen from './screens/LoginScreen'; // <-- NEW
import RegisterScreen from './screens/RegisterScreen'; // <-- NEW
import AddPlantScreen from './screens/AddPlantScreen';

function App() {
    return (
        <BrowserRouter>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<HomeScreen />} />
                    <Route path="/login" element={<LoginScreen />} />
                    <Route path="/register" element={<RegisterScreen />} />

                    {/* Protected Routes - Only accessible if logged in */}
                    <Route element={<ProtectedRoutes />}>
                        {/* The Home page (/) and Add Plant page are now protected */}
                        <Route path="/" element={<HomeScreen />} />
                        <Route path="/add-plant" element={<AddPlantScreen />} /> 
                    </Route>
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;