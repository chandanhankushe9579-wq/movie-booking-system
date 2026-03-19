import React from 'react'; 
import { Users, Ticket, DollarSign, Film, TrendingUp, Calendar, Clock, Star } from 'lucide-react'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'; 
 
const Dashboard = () => { 
  const { isDarkMode } = useTheme(); 
 
  const stats = [ 
    { label: 'Total Users', value: '15,234', change: '+12%', icon: Users, color: 'bg-blue-500' }, 
    { label: 'Tickets Sold', value: '45,678', change: '+8%', icon: Ticket, color: 'bg-green-500' }, 
    { label: 'Revenue', value: '$892K', change: '+23%', icon: DollarSign, color: 'bg-purple-500' }, 
    { label: 'Active Movies', value: '12', change: '+2', icon: Film, color: 'bg-orange-500' }, 
  ]; 
 
  const revenueData = [ 
    { month: 'Jan', revenue: 45000, tickets: 2800 }, 
    { month: 'Feb', revenue: 52000, tickets: 3100 }, 
    { month: 'Mar', revenue: 48000, tickets: 2900 }, 
    { month: 'Apr', revenue: 61000, tickets: 3600 }, 
    { month: 'May', revenue: 78000, tickets: 4200 }, 
    { month: 'Jun', revenue: 82000, tickets: 4500 }, 
  ]; 
 
  const movieData = [ 
    { name: 'Dune', value: 12500, color: '#4f46e5' }, 
    { name: 'Kung Fu Panda', value: 9800, color: '#10b981' }, 
    { name: 'Godzilla', value: 11200, color: '#f59e0b' }, 
    { name: 'Ghostbusters', value: 7600, color: '#ef4444' }, 
  ]; 
 
  const recentActivity = [ 
    { id: 1, action: 'New booking for Dune', time: '5 min ago', icon: Ticket }, 
    { id: 2, action: 'Movie added: Deadpool 3', time: '1 hour ago', icon: Film }, 
    { id: 3, action: 'Payment received', time: '2 hours ago', icon: DollarSign }, 
    { id: 4, action: 'New user registered', time: '3 hours ago', icon: Users }, 
  ]; 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      {/* Header */} 
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"> 
        <div> 
          <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Dashboard Overview</h1> 
          <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Welcome back! Here's what's happening today.</p> 
        </div> 
        <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg self-start md:self-auto ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}> 
          <Calendar size={16} className={isDarkMode ? 'text-gray-400' : 'text-gray-600'} /> 
          <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span> 
        </div> 
      </div> 
 
      {/* Stats Cards - Responsive Grid */} 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"> 
        {stats.map((stat, index) => ( 
          <div key={index} className={`p-4 md:p-5 rounded-xl shadow-lg ${stat.color} text-white hover:shadow-xl transition-all transform hover:-translate-y-1`}> 
            <div className="flex items-center justify-between mb-2 md:mb-3"> 
              <div className="p-2 md:p-2.5 bg-white/20 rounded-lg backdrop-blur-sm"> 
                <stat.icon size={18} className="md:w-5 md:h-5" /> 
              </div> 
              <span className="text-xs md:text-sm font-medium px-2 py-1 bg-white/20 rounded-full backdrop-blur-sm">{stat.change}</span> 
            </div> 
            <p className="text-xs md:text-sm font-medium text-white/80 mb-1">{stat.label}</p> 
            <p className="text-xl md:text-2xl font-bold">{stat.value}</p> 
          </div> 
        ))} 
      </div> 
 
      {/* Charts Section - Responsive Grid */} 
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6"> 
        {/* Revenue Chart - Takes 2 columns on desktop */} 
        <div className={`lg:col-span-2 p-4 md:p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4"> 
            <h2 className={`text-lg md:text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Revenue Overview</h2> 
            <select className={`text-sm px-3 py-1.5 rounded-lg border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-300' : 'bg-white border-gray-300 text-gray-700'}`}> 
              <option>Last 6 months</option> 
              <option>Last year</option> 
            </select> 
          </div> 
          <div className="h-64 md:h-72"> 
            <ResponsiveContainer width="100%" height="100%"> 
              <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}> 
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} /> 
                <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{ fontSize: 12 }} /> 
                <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{ fontSize: 12 }} tickFormatter={(value) => '$' + (value/1000).toFixed(0) + 'k'} /> 
                <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: 'none', borderRadius: '8px', fontSize: '12px' }} /> 
                <Line type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} /> 
              </LineChart> 
            </ResponsiveContainer> 
          </div> 
        </div> 
 
        {/* Recent Activity - 1 column */} 
        <div className={`p-4 md:p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
          <h2 className={`text-lg md:text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Recent Activity</h2> 
          <div className="space-y-3 md:space-y-4"> 
            {recentActivity.map((activity) => ( 
              <div key={activity.id} className="flex items-start space-x-3"> 
                <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}> 
                  <activity.icon size={14} className={isDarkMode ? 'text-gray-400' : 'text-gray-600'} /> 
                </div> 
                <div className="flex-1 min-w-0"> 
                  <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{activity.action}</p> 
                  <p className={`text-xs flex items-center mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}> 
                    <Clock size={10} className="mr-1" /> {activity.time} 
                  </p> 
                </div> 
              </div> 
            ))} 
          </div> 
        </div> 
      </div> 
 
      {/* Bottom Section - Responsive Grid */} 
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"> 
        {/* Movie Popularity */} 
        <div className={`p-4 md:p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
          <h2 className={`text-lg md:text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Movie Popularity</h2> 
          <div className="h-48 md:h-56"> 
            <ResponsiveContainer width="100%" height="100%"> 
              <PieChart> 
                <Pie data={movieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value"> 
                  {movieData.map((entry, index) => ( 
                    <Cell key={`cell-${index}`} fill={entry.color} /> 
                  ))} 
                </Pie> 
                <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: 'none', fontSize: '12px' }} /> 
              </PieChart> 
            </ResponsiveContainer> 
          </div> 
          <div className="grid grid-cols-2 gap-2 mt-3"> 
            {movieData.map((movie, index) => ( 
              <div key={index} className="flex items-center space-x-2"> 
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: movie.color }}></div> 
                <span className={`text-xs truncate ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{movie.name}</span> 
              </div> 
            ))} 
          </div> 
        </div> 
 
        {/* Tickets Sold Chart */} 
        <div className={`p-4 md:p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
          <h2 className={`text-lg md:text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Tickets Sold</h2> 
          <div className="h-48 md:h-56"> 
            <ResponsiveContainer width="100%" height="100%"> 
              <BarChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}> 
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} /> 
                <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{ fontSize: 12 }} /> 
                <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{ fontSize: 12 }} tickFormatter={(value) => (value/1000).toFixed(0) + 'k'} /> 
                <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: 'none', fontSize: '12px' }} /> 
                <Bar dataKey="tickets" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} /> 
              </BarChart> 
            </ResponsiveContainer> 
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}; 
 
export default Dashboard; 
