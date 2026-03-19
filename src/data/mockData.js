// Mock Data for Movie Booking System 
 
export const movies = [ 
  { id: 1, title: 'Dune: Part Two', genre: 'Sci-Fi', duration: 166, rating: 8.5, price: 12.99, releaseDate: '2024-03-15', availableSeats: 45 }, 
  { id: 2, title: 'Kung Fu Panda 4', genre: 'Animation', duration: 94, rating: 7.8, price: 10.99, releaseDate: '2024-03-08', availableSeats: 78 }, 
  { id: 3, title: 'Godzilla x Kong', genre: 'Action', duration: 115, rating: 8.2, price: 13.99, releaseDate: '2024-03-29', availableSeats: 23 }, 
  { id: 4, title: 'Ghostbusters', genre: 'Comedy', duration: 125, rating: 7.5, price: 11.99, releaseDate: '2024-03-22', availableSeats: 56 }, 
  { id: 5, title: 'Civil War', genre: 'Action', duration: 150, rating: 8.0, price: 12.99, releaseDate: '2024-04-12', availableSeats: 89 }, 
]; 
 
export const bookings = [ 
  { id: 1, movieId: 1, movieTitle: 'Dune: Part Two', customer: 'John Doe', email: 'john@email.com', tickets: 2, total: 25.98, date: '2024-03-15', status: 'confirmed' }, 
  { id: 2, movieId: 2, movieTitle: 'Kung Fu Panda 4', customer: 'Jane Smith', email: 'jane@email.com', tickets: 3, total: 32.97, date: '2024-03-16', status: 'pending' }, 
  { id: 3, movieId: 3, movieTitle: 'Godzilla x Kong', customer: 'Bob Johnson', email: 'bob@email.com', tickets: 1, total: 13.99, date: '2024-03-17', status: 'confirmed' }, 
  { id: 4, movieId: 1, movieTitle: 'Dune: Part Two', customer: 'Alice Brown', email: 'alice@email.com', tickets: 4, total: 51.96, date: '2024-03-18', status: 'cancelled' }, 
  { id: 5, movieId: 4, movieTitle: 'Ghostbusters', customer: 'Charlie Wilson', email: 'charlie@email.com', tickets: 2, total: 23.98, date: '2024-03-19', status: 'confirmed' }, 
]; 
 
export const dashboardStats = { 
  totalUsers: 15234, 
  totalBookings: 45678, 
  revenue: 892345, 
  activeMovies: 12, 
  occupancyRate: 89, 
  upcomingMovies: 5 
}; 
 
export const revenueData = [ 
  { month: 'Jan', revenue: 45000, bookings: 2800 }, 
  { month: 'Feb', revenue: 52000, bookings: 3100 }, 
  { month: 'Mar', revenue: 48000, bookings: 2900 }, 
  { month: 'Apr', revenue: 61000, bookings: 3600 }, 
  { month: 'May', revenue: 78000, bookings: 4200 }, 
  { month: 'Jun', revenue: 82000, bookings: 4500 }, 
]; 
 
export const moviePopularity = [ 
  { name: 'Dune', value: 12500, color: '#4f46e5' }, 
  { name: 'Kung Fu Panda', value: 9800, color: '#10b981' }, 
  { name: 'Godzilla', value: 11200, color: '#f59e0b' }, 
  { name: 'Ghostbusters', value: 7600, color: '#ef4444' }, 
]; 
 
export const calendarEvents = [ 
  { id: 1, title: 'Dune: Part Two', start: new Date(2024, 2, 15, 19, 0), end: new Date(2024, 2, 15, 22, 0) }, 
  { id: 2, title: 'Kung Fu Panda 4', start: new Date(2024, 2, 16, 14, 0), end: new Date(2024, 2, 16, 16, 30) }, 
  { id: 3, title: 'Godzilla x Kong', start: new Date(2024, 2, 29, 20, 0), end: new Date(2024, 2, 29, 23, 0) }, 
  { id: 4, title: 'Ghostbusters', start: new Date(2024, 2, 22, 16, 30), end: new Date(2024, 2, 22, 19, 0) }, 
]; 
