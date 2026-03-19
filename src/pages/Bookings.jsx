import React, { useState } from 'react'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { Search, CheckCircle, XCircle, Clock } from 'lucide-react'; 
 
const Bookings = () => { 
  const { isDarkMode } = useTheme(); 
  const [search, setSearch] = useState(''); 
 
  const bookings = [ 
    { id: 1, movie: 'Dune: Part Two', customer: 'John Doe', tickets: 2, total: 25.98, status: 'confirmed' }, 
    { id: 2, movie: 'Kung Fu Panda 4', customer: 'Jane Smith', tickets: 3, total: 32.97, status: 'pending' }, 
    { id: 3, movie: 'Godzilla x Kong', customer: 'Bob Johnson', tickets: 1, total: 13.99, status: 'cancelled' } 
  ]; 
 
  const getStatusIcon = (status) => { 
    switch(status) { 
      case 'confirmed': return <CheckCircle className="text-green-500" size={16} />; 
      case 'pending': return <Clock className="text-yellow-500" size={16} />; 
      case 'cancelled': return <XCircle className="text-red-500" size={16} />; 
      default: return null; 
    } 
  }; 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Bookings</h1> 
      <div className="relative"> 
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /> 
        <input 
          type="text" 
          placeholder="Search bookings..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          className={`w-full pl-10 pr-4 py-2 rounded-lg border ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`} 
        /> 
      </div> 
      <div className={`rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
        <table className="w-full"> 
          <thead className={isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}> 
            <tr> 
            </tr> 
          </thead> 
          <tbody> 
            {bookings.map((booking) => ( 
              <tr key={booking.id} className="border-t border-gray-200 dark:border-gray-700"> 
                  {getStatusIcon(booking.status)} 
              </tr> 
            ))} 
          </tbody> 
        </table> 
      </div> 
    </div> 
  ); 
}; 
 
export default Bookings; 
