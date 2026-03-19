import React from 'react'; 
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; 
import { ThemeProvider } from './contexts/ThemeContext'; 
import MainLayout from './layouts/MainLayout'; 
import Dashboard from './pages/Dashboard'; 
import Movies from './pages/Movies'; 
import Bookings from './pages/Bookings'; 
import CalendarPage from './pages/CalendarPage'; 
import KanbanPage from './pages/KanbanPage'; 
import Analytics from './pages/Analytics'; 
import Settings from './pages/Settings'; 
import './index.css'; 
 
function App() { 
  return ( 
    <ThemeProvider> 
      <BrowserRouter> 
        <Routes> 
          <Route path="/" element={<MainLayout />}> 
            <Route index element={<Dashboard />} /> 
            <Route path="movies" element={<Movies />} /> 
            <Route path="bookings" element={<Bookings />} /> 
            <Route path="calendar" element={<CalendarPage />} /> 
            <Route path="kanban" element={<KanbanPage />} /> 
            <Route path="analytics" element={<Analytics />} /> 
            <Route path="settings" element={<Settings />} /> 
          </Route> 
          <Route path="*" element={<Navigate to="/" replace />} /> 
        </Routes> 
      </BrowserRouter> 
    </ThemeProvider> 
  ); 
} 
 
export default App; 
