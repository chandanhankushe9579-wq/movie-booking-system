import React from 'react'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { TrendingUp, Users, Ticket, DollarSign } from 'lucide-react'; 
 
const Analytics = () => { 
  const { isDarkMode } = useTheme(); 
 
  const stats = [ 
    { label: 'Total Revenue', value: '$892K', change: '+23.5%', icon: DollarSign, color: 'bg-green-500' }, 
    { label: 'Total Bookings', value: '45.6K', change: '+15.2%', icon: Ticket, color: 'bg-blue-500' }, 
    { label: 'Active Users', value: '15.2K', change: '+12.3%', icon: Users, color: 'bg-purple-500' }, 
    { label: 'Growth', value: '+23%', change: '+23%', icon: TrendingUp, color: 'bg-orange-500' } 
  ]; 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Analytics</h1> 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> 
        {stats.map((stat, index) => ( 
          <div key={index} className={`p-4 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
            <div className="flex items-center justify-between mb-2"> 
              <div className={`p-2 rounded-lg ${stat.color}`}> 
                <stat.icon className="text-white" size={16} /> 
              </div> 
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">{stat.change}</span> 
            </div> 
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</p> 
            <p className={`text-lg md:text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p> 
          </div> 
        ))} 
      </div> 
    </div> 
  ); 
}; 
 
export default Analytics; 
