import React from 'react'; 
import { NavLink } from 'react-router-dom'; 
import { LayoutDashboard, Film, Ticket, Calendar, Kanban, BarChart3 } from 'lucide-react'; 
import { useTheme } from '../contexts/ThemeContext'; 
 
const MobileNav = () => { 
  const { isDarkMode } = useTheme(); 
 
  const menuItems = [ 
    { path: '/', icon: LayoutDashboard, label: 'Home' }, 
    { path: '/movies', icon: Film, label: 'Movies' }, 
    { path: '/bookings', icon: Ticket, label: 'Bookings' }, 
    { path: '/calendar', icon: Calendar, label: 'Calendar' }, 
    { path: '/kanban', icon: Kanban, label: 'Tasks' }, 
    { path: '/analytics', icon: BarChart3, label: 'Stats' }, 
  ]; 
 
  return ( 
    <nav className={"fixed bottom-0 left-0 right-0 border-t flex justify-around py-2 " + 
      (isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200')}> 
      {menuItems.map((item) => ( 
        <NavLink 
          key={item.path} 
          to={item.path} 
          className={({ isActive }) => 
            `flex flex-col items-center p-2 rounded-lg transition-colors ${ 
              isActive 
                ? 'text-indigo-600 dark:text-indigo-400' 
                : isDarkMode ? 'text-gray-400' : 'text-gray-600' 
            }` 
          } 
        > 
          <item.icon size={20} /> 
          <span className="text-xs mt-1">{item.label}</span> 
        </NavLink> 
      ))} 
    </nav> 
  ); 
}; 
 
export default MobileNav; 
