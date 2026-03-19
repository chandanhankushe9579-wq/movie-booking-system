import React from 'react'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { Search, Bell, Moon, Sun, User } from 'lucide-react'; 
 
const Topbar = () => { 
  const { isDarkMode, toggleTheme } = useTheme(); 
 
  return ( 
    <header className={`h-16 px-6 flex items-center justify-between ${isDarkMode ? 'bg-gray-900 border-b border-gray-800' : 'bg-white border-b border-gray-200'}`}> 
      <div className="flex items-center flex-1"> 
        <div className="relative w-96"> 
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} /> 
          <input 
            type="text" 
            placeholder="Search movies, bookings..." 
            className={`w-full pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' : 'bg-gray-100 border-gray-200 text-gray-900 placeholder-gray-500'}`} 
          /> 
        </div> 
      </div> 
      <div className="flex items-center space-x-4"> 
        <button className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}> 
          <Bell size={20} className={isDarkMode ? 'text-gray-400' : 'text-gray-600'} /> 
        </button> 
        <button onClick={toggleTheme} className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}> 
          {isDarkMode ? <Sun size={20} className="text-gray-400" /> : <Moon size={20} className="text-gray-600" />} 
        </button> 
        <div className="flex items-center space-x-3 pl-2 border-l ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}"> 
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center"> 
            <User size={20} className="text-white" /> 
          </div> 
          <div className="text-sm"> 
            <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Admin User</p> 
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>admin@moviebook.com</p> 
          </div> 
        </div> 
      </div> 
    </header> 
  ); 
}; 
 
export default Topbar; 
