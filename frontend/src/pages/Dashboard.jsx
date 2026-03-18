import React, { useState, useEffect } from 'react';
import { taskService, activityService } from '../services/api';
import { useAuth } from '../store/AuthContext';
import styles from '../styles/Dashboard.module.css';
import { 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp,
  MoreVertical,
  Calendar,
  Filter,
  Cpu,
  Workflow,
  Zap,
  ArrowRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, logsRes] = await Promise.all([
          taskService.getTasks(),
          activityService.getLogs()
        ]);
        setTasks(tasksRes.data);
        setActivities(logsRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { title: 'Total Tasks', value: tasks.length, icon: <TrendingUp size={24} />, color: '#6366f1' },
    { title: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, icon: <Clock size={24} />, color: '#f59e0b' },
    { title: 'Completed', value: tasks.filter(t => t.status === 'Completed').length, icon: <CheckCircle2 size={24} />, color: '#22c55e' },
    { title: 'Pending', value: tasks.filter(t => t.status === 'Pending').length, icon: <AlertCircle size={24} />, color: '#ef4444' },
  ];

  const pieData = [
    { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length },
    { name: 'Pending', value: tasks.filter(t => t.status === 'Pending').length },
  ];
  const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

  const barData = [
    { name: 'Mon', tasks: 4 },
    { name: 'Tue', tasks: 7 },
    { name: 'Wed', tasks: 5 },
    { name: 'Thu', tasks: 8 },
    { name: 'Fri', tasks: 6 },
    { name: 'Sat', tasks: 3 },
    { name: 'Sun', tasks: 2 },
  ];

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
           <h1>Dashboard Overview</h1>
           <p>Welcome back, {user?.username}! Here's what's happening today.</p>
        </div>
        <button className={styles.addTaskBtn}>
          <Plus size={20} />
          <span>New Task</span>
        </button>
      </header>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx} 
            className={styles.statCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>{stat.title}</span>
              <span className={styles.statValue}>{stat.value}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        {/* Weekly Productivity */}
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
             <h3>Weekly Productivity</h3>
             <MoreVertical size={18} color="var(--text-muted)" />
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Bar dataKey="tasks" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task Distribution */}
        <div className={styles.chartCardSmall}>
          <div className={styles.cardHeader}>
             <h3>Task Distribution</h3>
             <MoreVertical size={18} color="var(--text-muted)" />
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie 
                  data={pieData} 
                  innerRadius={60} 
                  outerRadius={100} 
                  paddingAngle={5} 
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.chartLegend}>
               {pieData.map((entry, idx) => (
                 <div key={idx} className={styles.legendItem}>
                   <span className={styles.dot} style={{ backgroundColor: COLORS[idx] }}></span>
                   <span>{entry.name}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        {/* Recent Tasks */}
        <div className={styles.listCard}>
          <div className={styles.cardHeader}>
             <h3>Upcoming Deadlines</h3>
             <button className={styles.viewAllBtn}>View All</button>
          </div>
          <div className={styles.taskList}>
            {tasks.slice(0, 4).map((task) => (
              <div key={task.id} className={styles.taskItem}>
                 <div className={styles.taskCheck}>
                    <div className={`${styles.statusDot} ${styles[task.status.toLowerCase().replace(' ', '')]}`}></div>
                 </div>
                 <div className={styles.taskContent}>
                    <p className={styles.taskTitle}>{task.title}</p>
                    <div className={styles.taskMeta}>
                       <Calendar size={12} />
                       <span>{task.due_date ? format(new Date(task.due_date), 'MMM dd, yyyy') : 'No due date'}</span>
                    </div>
                 </div>
                 <div className={`${styles.priorityBadge} ${styles[task.priority.toLowerCase()]}`}>
                   {task.priority}
                 </div>
              </div>
            ))}
            {tasks.length === 0 && <p className={styles.empty}>No tasks found.</p>}
          </div>
        </div>

        {/* Activity Logs */}
        <div className={styles.activityCard}>
          <div className={styles.cardHeader}>
             <h3>Recent Activity</h3>
             <Filter size={18} color="var(--text-muted)" />
          </div>
          <div className={styles.activityList}>
            {activities.map((log) => (
              <div key={log.id} className={styles.activityItem}>
                 <div className={styles.activityDot}></div>
                 <div className={styles.activityInfo}>
                    <p>{log.action}</p>
                    <span>{format(new Date(log.timestamp), 'h:mm a')}</span>
                 </div>
              </div>
            ))}
            {activities.length === 0 && <p className={styles.empty}>No recent activity.</p>}
          </div>
        </div>
      </div>

      {/* Advanced AI & Workflow Section */}
      <div className={styles.aiSection}>
        <motion.div 
          className={styles.aiCard}
          whileHover={{ y: -5 }}
        >
          <div className={styles.aiHeader}>
            <div className={styles.aiIcon}><Cpu size={24} /></div>
            <div>
              <span className={styles.aiBadge}>AI Engine</span>
              <h3 className={styles.aiTitle}>Smart Prioritization</h3>
            </div>
          </div>
          <p className={styles.aiDesc}>
            Our AI analyzes your upcoming deadlines and historical performance to suggest the most impactful tasks for today.
          </p>
          <div className={styles.aiFooter}>
             <button className={styles.aiActionBtn}>Run Analysis <ArrowRight size={14} /></button>
          </div>
        </motion.div>

        <motion.div 
          className={styles.aiCard}
          whileHover={{ y: -5 }}
        >
          <div className={styles.aiHeader}>
            <div className={styles.aiIcon}><Workflow size={24} /></div>
            <div>
              <span className={styles.aiBadge}>Automation</span>
              <h3 className={styles.aiTitle}>Workflow Sync</h3>
            </div>
          </div>
          <p className={styles.aiDesc}>
            Automatically sync tasks across your calendar and connected team channels. No more manual updates.
          </p>
          <div className={styles.aiFooter}>
             <button className={styles.aiActionBtn}>Config Automations <ArrowRight size={14} /></button>
          </div>
        </motion.div>

        <motion.div 
          className={styles.aiCard}
          whileHover={{ y: -5 }}
        >
          <div className={styles.aiHeader}>
            <div className={styles.aiIcon}><Zap size={24} /></div>
            <div>
              <span className={styles.aiBadge}>Live</span>
              <h3 className={styles.aiTitle}>Productivity Pulse</h3>
            </div>
          </div>
          <p className={styles.aiDesc}>
            Get real-time feedback on your focus blocks. Optimized for deep work sessions and high throughput.
          </p>
          <div className={styles.aiFooter}>
             <button className={styles.aiActionBtn}>View Pulse <ArrowRight size={14} /></button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
