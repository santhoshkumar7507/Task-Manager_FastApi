import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  BarChart3, 
  User, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Search,
  Moon,
  Sun
} from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { useTheme } from '../store/ThemeContext';
import styles from '../styles/Layout.module.css';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const darkMode = theme === 'dark';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { title: 'My Tasks', icon: <CheckSquare size={20} />, path: '/tasks' },
    { title: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics' },
    { title: 'Profile', icon: <User size={20} />, path: '/profile' },
  ];

  return (
    <div className={`${styles.container} ${darkMode ? styles.dark : styles.light}`} data-theme={theme}>
      {/* Sidebar */}
      <motion.aside 
        className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : styles.sidebarClosed}`}
        animate={{ width: sidebarOpen ? 260 : 80 }}
      >
        <div className={styles.logoContainer}>
          <div className={styles.logoIcon}>TG</div>
          {sidebarOpen && <span className={styles.logoText}>TaskGravity</span>}
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={`/app${item.path}`} 
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {sidebarOpen && <span className={styles.navText}>{item.title}</span>}
              {!sidebarOpen && <div className={styles.tooltip}>{item.title}</div>}
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button 
              className={styles.sidebarToggle} 
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className={styles.searchBar}>
              <Search size={18} />
              <input type="text" placeholder="Search tasks..." />
            </div>
          </div>

          <div className={styles.headerRight}>
             <button className={styles.themeToggle} onClick={toggleTheme}>
               {darkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <div className={styles.notifWrapper}>
               <button className={styles.notifBtn} onClick={() => setShowNotifications(!showNotifications)}>
                 <Bell size={20} />
                 <span className={styles.badge}></span>
               </button>
               {showNotifications && (
                 <motion.div 
                   className={styles.notifDropdown}
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                 >
                   <h4>Notifications</h4>
                   <div className={styles.notifList}>
                      <div className={styles.notifItem}>
                         <div className={styles.notifDot}></div>
                         <div className={styles.notifContent}>
                           <p>Welcome to <b>TaskGravity</b>!</p>
                           <span>Just now</span>
                         </div>
                      </div>
                      <div className={styles.notifItem}>
                         <div className={styles.notifDot}></div>
                         <div className={styles.notifContent}>
                           <p>Task <b>"Design Mockups"</b> assigned to you.</p>
                           <span>2h ago</span>
                         </div>
                      </div>
                   </div>
                   <button className={styles.allNotifBtn}>See all notifications</button>
                 </motion.div>
               )}
             </div>
             <div className={styles.userProfile} onClick={() => navigate('/app/profile')}>
                <span className={styles.userName}>{user?.username}</span>
                <div className={styles.userAvatar}>
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
             </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <section className={styles.content}>
          <AnimatePresence mode="wait">
             <motion.div
               key={window.location.pathname}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.3 }}
             >
               <Outlet />
             </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
};

export default Layout;
