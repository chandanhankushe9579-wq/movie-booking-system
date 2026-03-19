const fs = require('fs'); 
const path = require('path'); 
 
const files = [ 
  'src/layouts/MainLayout.jsx', 
  'src/pages/CalendarPage.jsx', 
  'src/pages/KanbanPage.jsx', 
  'src/pages/Bookings.jsx', 
  'src/pages/Movies.jsx', 
  'src/pages/Analytics.jsx', 
  'src/pages/Settings.jsx' 
]; 
 
files.forEach(file => { 
  try { 
    const filePath = path.join(__dirname, file); 
    let content = fs.readFileSync(filePath, 'utf8'); 
 
    // Replace all the < and > with proper JSX syntax 
    content = content.replace(/\>/g, '
    content = content.replace(/\=/g, '='); 
 
    // Fix specific issues 
    // Fix the MainLayout.jsx error 
 
    // Remove any stray characters 
    content = content.replace(/}\s*\)\s*}\s*\)/g, '})'); 
    content = content.replace(/}\s*\)\s*}/g, '})'); 
    content = content.replace(/\s*{\s*}\s*/g, ' {} '); 
 
    fs.writeFileSync(filePath, content, 'utf8'); 
    console.log('? Fixed: ' + file); 
  } catch (err) { 
    console.log('? Error fixing ' + file + ': ' + err.message); 
  } 
}); 
 
console.log('\\n?? All syntax fixes complete!'); 
