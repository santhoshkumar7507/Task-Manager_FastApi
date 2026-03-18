import React, { useState, useEffect } from 'react';
import { taskService } from '../services/api';
import styles from '../styles/Tasks.module.css';
import { 
  Plus, 
  Search, 
  Filter, 
  LayoutGrid, 
  List as ListIcon, 
  MoreVertical,
  Calendar,
  Trash2,
  CheckCircle,
  Clock,
  Circle
} from 'lucide-react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState('kanban'); // 'kanban' or 'list'
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ status: '', priority: '' });
  
  const [newTask, setNewTask] = useState({ 
    title: '', 
    description: '', 
    status: 'Pending', 
    priority: 'Low',
    due_date: '',
    start_date: '',
    end_date: ''
  });

  useEffect(() => {
    fetchTasks();
  }, [search, filter]);

  const fetchTasks = async () => {
    try {
      const params = {
        search: search || undefined,
        status: filter.status || undefined,
        priority: filter.priority || undefined
      };
      const response = await taskService.getTasks(params);
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const response = await taskService.createTask(newTask);
      setTasks([...tasks, response.data]);
      setShowModal(false);
      setNewTask({ title: '', description: '', status: 'Pending', priority: 'Low', due_date: '', start_date: '', end_date: '' });
      toast.success('Task created successfully');
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
      toast.success('Task deleted');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await taskService.updateTask(id, { status: newStatus });
      setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const columns = [
    { id: 'Pending', title: 'To Do', icon: <Circle size={18} color="#ef4444" /> },
    { id: 'In Progress', title: 'In Progress', icon: <Clock size={18} color="#f59e0b" /> },
    { id: 'Completed', title: 'Completed', icon: <CheckCircle size={18} color="#22c55e" /> },
  ];

  const TaskCard = ({ task }) => (
    <motion.div 
      className={styles.taskCard}
      layoutId={String(task.id)}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4, transition: { duration: 0.1 } }}
    >
      <div className={styles.cardHeader}>
        <span className={`${styles.badge} ${styles[task.priority.toLowerCase()]}`}>
          {task.priority}
        </span>
        <div className={styles.cardActions}>
          <button onClick={() => handleDeleteTask(task.id)} className={styles.iconBtn}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <h4 className={styles.cardTitle}>{task.title}</h4>
      <p className={styles.cardDesc}>{task.description}</p>
      
      <div className={styles.cardFooter}>
          <div className={styles.dueInfo}>
             <Calendar size={14} />
             <span>
               {task.start_date && task.end_date 
                 ? `${format(new Date(task.start_date), 'MMM dd')} - ${format(new Date(task.end_date), 'MMM dd')}`
                 : task.due_date ? format(new Date(task.due_date), 'MMM dd') : 'No timeline'
               }
             </span>
          </div>
         <select 
           value={task.status} 
           onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
           className={styles.statusSelect}
         >
           <option value="Pending">To Do</option>
           <option value="In Progress">In Progress</option>
           <option value="Completed">Completed</option>
         </select>
      </div>
    </motion.div>
  );

  return (
    <div className={styles.tasksPage}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
           <h1>My Tasks</h1>
           <p>Manage and organize your workload efficiency.</p>
        </div>
        <div className={styles.headerRight}>
           <div className={styles.searchBox}>
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Find a task..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
           </div>
           <button onClick={() => setShowModal(true)} className={styles.createBtn}>
              <Plus size={20} />
              <span>Create Task</span>
           </button>
        </div>
      </header>

      {/* Toolbar */}
      <div className={styles.toolbar}>
         <div className={styles.filters}>
            <div className={styles.filterGroup}>
               <Filter size={16} />
               <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
                  <option value="">All Status</option>
                  <option value="Pending">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
               </select>
            </div>
            <div className={styles.filterGroup}>
               <select value={filter.priority} onChange={(e) => setFilter({ ...filter, priority: e.target.value })}>
                  <option value="">All Priority</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
               </select>
            </div>
         </div>

         <div className={styles.viewToggle}>
            <button 
              className={view === 'kanban' ? styles.activeView : ''} 
              onClick={() => setView('kanban')}
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              className={view === 'list' ? styles.activeView : ''} 
              onClick={() => setView('list')}
            >
              <ListIcon size={18} />
            </button>
         </div>
      </div>

      {/* Kanban Board */}
      {view === 'kanban' ? (
        <div className={styles.kanbanBoard}>
          {columns.map(col => (
            <div key={col.id} className={styles.kanbanColumn}>
              <div className={styles.columnHeader}>
                 <div className={styles.columnTitle}>
                    {col.icon}
                    <h3>{col.title}</h3>
                    <span className={styles.count}>{tasks.filter(t => t.status === col.id).length}</span>
                 </div>
                 <button className={styles.addSmall}><Plus size={16} /></button>
              </div>
              <div className={styles.columnTasks}>
                <AnimatePresence>
                  {tasks.filter(t => t.status === col.id).map(task => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className={styles.listView}>
           <table className={styles.taskTable}>
              <thead>
                 <tr>
                    <th>Task Name</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                 </tr>
              </thead>
              <tbody>
                 {tasks.map(task => (
                   <tr key={task.id} className={styles.tableRow}>
                      <td className={styles.tableTitle}>{task.title}</td>
                      <td>
                         <span className={`${styles.statusBadge} ${styles[task.status.toLowerCase().replace(' ', '')]}`}>
                            {task.status}
                         </span>
                      </td>
                      <td>
                         <span className={`${styles.priorityBadge} ${styles[task.priority.toLowerCase()]}`}>
                            {task.priority}
                         </span>
                      </td>
                      <td>{task.due_date ? format(new Date(task.due_date), 'MMM dd, yyyy') : '-'}</td>
                      <td>
                        <div className={styles.tableActions}>
                           <button onClick={() => handleDeleteTask(task.id)} className={styles.iconBtn}>
                             <Trash2 size={16} />
                           </button>
                        </div>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
           {tasks.length === 0 && <div className={styles.empty}>No tasks found.</div>}
        </div>
      )}

      {/* Create Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
           <motion.div 
             className={styles.modal} 
             onClick={e => e.stopPropagation()}
             initial={{ opacity: 0, scale: 0.95, y: 20 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
           >
              <h3>Create New Task</h3>
              <form onSubmit={handleCreateTask}>
                 <div className={styles.field}>
                    <label>Task Title</label>
                    <input 
                      type="text" 
                      required 
                      value={newTask.title}
                      onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                      placeholder="e.g. Design Logo"
                    />
                 </div>
                 <div className={styles.field}>
                    <label>Description</label>
                    <textarea 
                      value={newTask.description}
                      onChange={e => setNewTask({ ...newTask, description: e.target.value })}
                      placeholder="More details about the task..."
                    />
                 </div>
                 <div className={styles.row}>
                    <div className={styles.field}>
                       <label>Status</label>
                       <select value={newTask.status} onChange={e => setNewTask({ ...newTask, status: e.target.value })}>
                          <option value="Pending">To Do</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                       </select>
                    </div>
                    <div className={styles.field}>
                       <label>Priority</label>
                       <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })}>
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                       </select>
                    </div>
                 </div>
                 <div className={styles.row}>
                    <div className={styles.field}>
                       <label>Start Date</label>
                       <input 
                         type="date" 
                         value={newTask.start_date}
                         onChange={e => setNewTask({ ...newTask, start_date: e.target.value })}
                       />
                    </div>
                    <div className={styles.field}>
                       <label>End Date</label>
                       <input 
                         type="date" 
                         value={newTask.end_date}
                         onChange={e => setNewTask({ ...newTask, end_date: e.target.value })}
                       />
                    </div>
                 </div>
                 <div className={styles.field}>
                    <label>Due Date</label>
                    <input 
                      type="date" 
                      value={newTask.due_date}
                      onChange={e => setNewTask({ ...newTask, due_date: e.target.value })}
                    />
                 </div>
                 <div className={styles.modalActions}>
                    <button type="button" onClick={() => setShowModal(false)} className={styles.cancelBtn}>Cancel</button>
                    <button type="submit" className={styles.saveBtn}>Create Task</button>
                 </div>
              </form>
           </motion.div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
