import React, { useState } from 'react'; 
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { Plus, MoreVertical, Clock, AlertCircle, CheckCircle } from 'lucide-react'; 
 
const KanbanPage = () => { 
  const { isDarkMode } = useTheme(); 
  const [columns, setColumns] = useState({ 
    todo: { 
      id: 'todo', 
      title: 'To Do', 
      tasks: [ 
        { id: '1', title: 'Schedule Dune premiere', priority: 'high' }, 
        { id: '2', title: 'Update weekend pricing', priority: 'medium' }, 
        { id: '3', title: 'Add new movie listings', priority: 'low' } 
      ] 
    }, 
    inProgress: { 
      id: 'inProgress', 
      title: 'In Progress', 
      tasks: [ 
        { id: '4', title: 'Process refund requests', priority: 'high' }, 
        { id: '5', title: 'Fix payment gateway', priority: 'high' } 
      ] 
    }, 
    done: { 
      id: 'done', 
      title: 'Done', 
      tasks: [ 
        { id: '6', title: 'Update seat layout', priority: 'medium' } 
      ] 
    } 
  }); 
 
  const onDragEnd = (result) => { 
    const { source, destination } = result; 
    if (!destination) return; 
 
    const sourceCol = columns[source.droppableId]; 
    const destCol = columns[destination.droppableId]; 
    const sourceTasks = [...sourceCol.tasks]; 
    const destTasks = [...destCol.tasks]; 
    const [removed] = sourceTasks.splice(source.index, 1); 
    destTasks.splice(destination.index, 0, removed); 
 
    setColumns({ 
      ...columns, 
      [source.droppableId]: { ...sourceCol, tasks: sourceTasks }, 
      [destination.droppableId]: { ...destCol, tasks: destTasks } 
    }); 
  }; 
 
  const getPriorityColor = (priority) => { 
    switch(priority) { 
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'; 
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'; 
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'; 
      default: return ''; 
    } 
  }; 
 
  return ( 
    <div className="space-y-4 md:space-y-6"> 
      <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Task Board</h1> 
      <DragDropContext onDragEnd={onDragEnd}> 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"> 
          {Object.values(columns).map((column) => ( 
            <div key={column.id} className={`p-4 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}> 
              <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}> 
                {column.title} ({column.tasks.length}) 
              </h2> 
              <Droppable droppableId={column.id}> 
                {(provided, snapshot) => ( 
                  <div 
                    ref={provided.innerRef} 
                    {...provided.droppableProps} 
                    className={`min-h-[200px] transition-colors rounded-lg ${snapshot.isDraggingOver ? (isDarkMode ? 'bg-gray-700' : 'bg-gray-100') : ''}`} 
                  > 
                    {column.tasks.map((task, index) => ( 
                      <Draggable key={task.id} draggableId={task.id} index={index}> 
                        {(provided, snapshot) => ( 
                          <div 
                            ref={provided.innerRef} 
                            {...provided.draggableProps} 
                            {...provided.dragHandleProps} 
                            className={`p-3 mb-2 rounded-lg shadow-sm border cursor-move ${ 
                              snapshot.isDragging ? 'shadow-lg ring-2 ring-indigo-500' : '' 
                            } ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`} 
                          > 
                            <div className="flex justify-between items-start"> 
                              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{task.title}</p> 
                              <MoreVertical size={16} className={isDarkMode ? 'text-gray-500' : 'text-gray-400'} /> 
                            </div> 
                            <span className={`inline-block px-2 py-1 mt-2 text-xs rounded-full ${getPriorityColor(task.priority)}`}> 
                              {task.priority} 
                            </span> 
                          </div> 
                        )} 
                      </Draggable> 
                    ))} 
                    {provided.placeholder} 
                  </div> 
                )} 
              </Droppable> 
            </div> 
          ))} 
        </div> 
      </DragDropContext> 
    </div> 
  ); 
}; 
 
export default KanbanPage; 
