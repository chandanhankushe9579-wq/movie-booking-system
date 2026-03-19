import React, { useState } from 'react'; 
import { Calendar, momentLocalizer } from 'react-big-calendar'; 
import moment from 'moment'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Film, MapPin, Clock } from 'lucide-react'; 
import 'react-big-calendar/lib/css/react-big-calendar.css'; 
 
const localizer = momentLocalizer(moment); 
 
const CalendarPage = () => { 
  const { isDarkMode } = useTheme(); 
  const [view, setView] = useState('month'); 
  const [date, setDate] = useState(new Date()); 
  const [selectedEvent, setSelectedEvent] = useState(null); 
 
  const events = [ 
    { 
      id: 1, 
      title: 'Dune: Part Two', 
      start: new Date(2026, 2, 15, 19, 0), 
      end: new Date(2026, 2, 15, 22, 0), 
      resource: { movieId: 1, theater: 'Screen 1', price: '$12.99', available: 45 } 
    }, 
    { 
      id: 2, 
      title: 'Kung Fu Panda 4', 
      start: new Date(2026, 2, 16, 14, 0), 
      end: new Date(2026, 2, 16, 16, 30), 
      resource: { movieId: 2, theater: 'Screen 2', price: '$10.99', available: 78 } 
    }, 
    { 
      id: 3, 
      title: 'Godzilla x Kong', 
      start: new Date(2026, 2, 29, 20, 0), 
      end: new Date(2026, 2, 29, 23, 0), 
      resource: { movieId: 3, theater: 'Screen 3', price: '$13.99', available: 23 } 
    }, 
    { 
      id: 4, 
      title: 'Ghostbusters', 
      start: new Date(2026, 2, 22, 16, 30), 
      end: new Date(2026, 2, 22, 19, 0), 
      resource: { movieId: 4, theater: 'Screen 1', price: '$11.99', available: 56 } 
    } 
  ]; 
 
  const handleNavigate = (action) => { 
    const newDate = new Date(date); 
    if (action === 'TODAY') { 
      setDate(new Date()); 
    } else if (action === 'PREV') { 
      if (view === 'month') newDate.setMonth(date.getMonth() - 1); 
      else if (view === 'week') newDate.setDate(date.getDate() - 7); 
      else if (view === 'day') newDate.setDate(date.getDate() - 1); 
      setDate(newDate); 
    } else if (action === 'NEXT') { 
      if (view === 'month') newDate.setMonth(date.getMonth() + 1); 
      else if (view === 'week') newDate.setDate(date.getDate() + 7); 
      else if (view === 'day') newDate.setDate(date.getDate() + 1); 
      setDate(newDate); 
    } 
  }; 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Movie Schedule Calendar</h1> 
      <div className={`p-4 md:p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
        <Calendar 
          localizer={localizer} 
          events={events} 
          startAccessor="start" 
          endAccessor="end" 
          date={date} 
          view={view} 
          onView={setView} 
          onNavigate={setDate} 
          onSelectEvent={setSelectedEvent} 
          style={{ height: 600 }} 
          className={isDarkMode ? 'dark-calendar' : ''} 
          eventPropGetter={(event) => ({ 
            style: { 
              backgroundColor: '#4f46e5', 
              borderRadius: '6px', 
              border: 'none', 
              color: 'white' 
            } 
          })} 
        /> 
      </div> 
    </div> 
  ); 
}; 
 
export default CalendarPage; 
