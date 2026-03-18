import React, { useState, useEffect } from 'react';
import { taskService } from '../services/api';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import styles from '../styles/Dashboard.module.css';

const Analytics = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService.getTasks().then(res => {
      setTasks(res.data);
      setLoading(false);
    });
  }, []);

  const data = [
    { name: 'Jan', completed: 12, pending: 5 },
    { name: 'Feb', completed: 18, pending: 8 },
    { name: 'Mar', completed: 25, pending: 12 },
    { name: 'Apr', completed: 20, pending: 7 },
    { name: 'May', completed: 32, pending: 15 },
    { name: 'Jun', completed: 28, pending: 10 },
  ];

  return (
    <div className={styles.dashboard}>
       <h1>Task Analytics</h1>
       <p>Track your productivity over time.</p>

       <div className={styles.chartsGrid}>
          <div className={styles.chartCard} style={{ gridColumn: '1 / -1' }}>
             <h3>Task Completion Trend</h3>
             <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={data}>
                   <defs>
                      <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                         <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                   <XAxis dataKey="name" stroke="var(--text-muted)" />
                   <YAxis stroke="var(--text-muted)" />
                   <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                   <Area type="monotone" dataKey="completed" stroke="var(--primary)" fillOpacity={1} fill="url(#colorComp)" />
                </AreaChart>
             </ResponsiveContainer>
          </div>
       </div>
    </div>
  );
};

export default Analytics;
