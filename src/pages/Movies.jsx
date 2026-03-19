import React, { useState } from 'react'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { Search, Star } from 'lucide-react'; 
 
const Movies = () => { 
  const { isDarkMode } = useTheme(); 
  const [search, setSearch] = useState(''); 
 
  const movies = [ 
    { id: 1, title: 'Dune: Part Two', genre: 'Sci-Fi', duration: 166, rating: 8.5, price: 12.99 }, 
    { id: 2, title: 'Kung Fu Panda 4', genre: 'Animation', duration: 94, rating: 7.8, price: 10.99 }, 
    { id: 3, title: 'Godzilla x Kong', genre: 'Action', duration: 115, rating: 8.2, price: 13.99 } 
  ]; 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Movies</h1> 
      <div className="relative"> 
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /> 
        <input 
          type="text" 
          placeholder="Search movies..." 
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
            {movies.map((movie) => ( 
              <tr key={movie.id} className="border-t border-gray-200 dark:border-gray-700"> 
                  <Star size={14} className="text-yellow-400" /> 
              </tr> 
            ))} 
          </tbody> 
        </table> 
      </div> 
    </div> 
  ); 
}; 
 
export default Movies; 
