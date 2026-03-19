import React from 'react'; 
import { NavLink } from 'react-router-dom'; 
import { LayoutDashboard, Film, Ticket, Calendar, Kanban, BarChart3, Settings } from 'lucide-react'; 
import { useTheme } from '../contexts/ThemeContext'; 
 
const Sidebar = ({ onClose, isMobile }) => { 
  const { isDarkMode } = useTheme(); 
 
  const menuItems = [ 
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' }, 
    { path: '/movies', icon: Film, label: 'Movies' }, 
    { path: '/bookings', icon: Ticket, label: 'Bookings' }, 
    { path: '/calendar', icon: Calendar, label: 'Calendar' }, 
    { path: '/kanban', icon: Kanban, label: 'Tasks' }, 
    { path: '/analytics', icon: BarChart3, label: 'Analytics' }, 
    { path: '/settings', icon: Settings, label: 'Settings' } 
  ]; 
 
  return ( 
    <aside className={`w-64 h-full ${isDarkMode ? 'bg-gray-900' : 'bg-white'} shadow-xl`}> 
      <div className="p-4"> 
        <div className="flex items-center space-x-2 mb-8"> 
          <Film className="w-8 h-8 text-indigo-600" /> 
          <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>MovieBook</h1> 
        </div> 
        <nav className="space-y-1"> 
          {menuItems.map((item) => ( 
            <NavLink 
              key={item.path} 
              to={item.path} 
              onClick={isMobile ? onClose : undefined} 
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${ 
                  isActive ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-400' : 
                  isDarkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900' 
                }` 
              } 
            > 
              <item.icon size={20} /> 
              <span className="font-medium">{item.label}</span> 
            </NavLink> 
          ))} 
        </nav> 
      </div> 
    </aside> 
  ); 
}; 
 
export default Sidebar; 
