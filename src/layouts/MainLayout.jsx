import React, { useState, useEffect } from 'react'; 
import { Outlet } from 'react-router-dom'; 
import Sidebar from '../components/Sidebar'; 
import Topbar from '../components/Topbar'; 
import { useTheme } from '../contexts/ThemeContext'; 
 
const MainLayout = () => { 
  const { isDarkMode } = useTheme(); 
  const [sidebarOpen, setSidebarOpen] = useState(false); 
 
  return ( 
    <div className={isDarkMode ? 'dark' : ''}> 
      <div className="flex h-screen bg-gray-100 dark:bg-gray-950"> 
        <Sidebar onClose={() => setSidebarOpen(false)} isMobile={false} /> 
        <div className="flex-1 flex flex-col"> 
          <Topbar onMenuClick={() => setSidebarOpen(true)} isMobile={false} /> 
          <main className="flex-1 overflow-auto p-4 md:p-6"> 
            <div className="max-w-7xl mx-auto"> 
              <Outlet /> 
            </div> 
          </main> 
        </div> 
      </div> 
    </div> 
  ); 
}; 
 
export default MainLayout; 
