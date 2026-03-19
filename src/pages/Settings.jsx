import React, { useState } from 'react'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { User, Bell, Shield, Save } from 'lucide-react'; 
 
const Settings = () => { 
  const { isDarkMode } = useTheme(); 
  const [activeTab, setActiveTab] = useState('profile'); 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Settings</h1> 
      <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700 pb-2"> 
        <button onClick={() => setActiveTab('profile')} className={`px-4 py-2 rounded-t-lg ${activeTab === 'profile' ? 'bg-indigo-600 text-white' : isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Profile</button> 
        <button onClick={() => setActiveTab('notifications')} className={`px-4 py-2 rounded-t-lg ${activeTab === 'notifications' ? 'bg-indigo-600 text-white' : isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Notifications</button> 
        <button onClick={() => setActiveTab('security')} className={`px-4 py-2 rounded-t-lg ${activeTab === 'security' ? 'bg-indigo-600 text-white' : isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Security</button> 
      </div> 
 
      <div className={`p-4 md:p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
 
 
 
        <div className="mt-4 flex justify-end"> 
          <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"> 
            <Save size={16} /> 
            <span>Save Changes</span> 
          </button> 
        </div> 
      </div> 
    </div> 
  ); 
}; 
 
export default Settings; 
