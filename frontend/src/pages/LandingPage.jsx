import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Layers, 
  Zap, 
  Clock, 
  Shield, 
  ArrowRight,
  Globe,
  Users,
  Sun,
  Moon,
  Cpu,
  Workflow,
  BarChart,
  MessageSquare
} from 'lucide-react';
import { useTheme } from '../store/ThemeContext';
import styles from '../styles/LandingPage.module.css';

const LandingPage = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>TG</div>
          <span>TaskGravity</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button onClick={toggleTheme} className={styles.themeToggle}>
             {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => navigate('/login')} className={styles.loginBtn}>Login</button>
          <button onClick={() => navigate('/login')} className={styles.signupBtn}>Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Manage tasks with <span>Gravity</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The premium task management system designed for speed, clarity, and performance. 
            Scale your productivity with our intuitive interface.
          </motion.p>
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button onClick={() => navigate('/login')} className={styles.primaryBtn}>
              Get Started Now 🚀 <ArrowRight size={20} />
            </button>
            <button className={styles.secondaryBtn}>View Demo</button>
          </motion.div>
        </div>
        <div className={styles.heroVisual}>
           <div className={styles.glassCard}>
              <div className={styles.cardLines}>
                 <div className={styles.line}></div>
                 <div className={styles.line}></div>
                 <div className={styles.line}></div>
              </div>
           </div>
           <div className={styles.floatingIcons}>
              <div className={styles.floatingIcon}><Clock size={24} /></div>
              <div className={styles.floatingIcon}><CheckCircle size={24} /></div>
              <div className={styles.floatingIcon}><Layers size={24} /></div>
           </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <div className={styles.sectionHeader}>
           <h2>Everything you need to ship faster</h2>
           <p>Stop juggling apps. Get everything done in one place.</p>
        </div>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}><Zap /></div>
            <h3>Real-time Sync</h3>
            <p>Collaborate with your team instantly. No more refreshes needed.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}><Globe /></div>
            <h3>Global Analytics</h3>
            <p>Visualize your progress with stunning charts and detailed metrics.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}><Shield /></div>
            <h3>Enterprise Security</h3>
            <p>Your data is protected with JWT encryption and role-based access.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}><Layers /></div>
            <h3>Kanban Boards</h3>
            <p>Organize work visually with a drag-and-drop workflow system.</p>
          </div>
        </div>

        {/* Advanced Features */}
        <div className={styles.advancedSection}>
           <div className={styles.advancedHeader}>
              <span className={styles.badge}>NEW</span>
              <h2>Professional Advanced Features</h2>
           </div>
           <div className={styles.advancedGrid}>
              <div className={styles.advancedCard}>
                 <Cpu className={styles.advIcon} />
                 <div className={styles.advInfo}>
                    <h4>AI Task Prioritization</h4>
                    <p>Our smart algorithm analyzes your habits to suggest the most critical tasks first.</p>
                 </div>
              </div>
              <div className={styles.advancedCard}>
                 <Workflow className={styles.advIcon} />
                 <div className={styles.advInfo}>
                    <h4>Workflow Automations</h4>
                    <p>Set triggers to move tasks and update statuses automatically across your team.</p>
                 </div>
              </div>
              <div className={styles.advancedCard}>
                 <BarChart className={styles.advIcon} />
                 <div className={styles.advInfo}>
                    <h4>Project Gantt Explorer</h4>
                    <p>Deep dive into project timelines with our advanced interactive Gantt chart viewer.</p>
                 </div>
              </div>
              <div className={styles.advancedCard}>
                 <MessageSquare className={styles.advIcon} />
                 <div className={styles.advInfo}>
                    <h4>Team Collaboration Hub</h4>
                    <p>End-to-end communication with built-in task comments and real-time editing.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Timeline Promo */}
      <section className={styles.promoSection}>
        <div className={styles.promoContent}>
           <h2>Track your <span>Timelines</span></h2>
           <p>Now with full timeline management! Define start and end dates for every task to visualize your project flow.</p>
           <button onClick={() => navigate('/login')} className={styles.primaryBtn}>Try it Now</button>
        </div>
        <div className={styles.promoImage}>
           {/* Mockup or Visual of Timeline */}
           <div className={styles.timelineMockup}>
              <div className={styles.timelineBar}></div>
              <div className={styles.timelineBarShort}></div>
              <div className={styles.timelineBarLong}></div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
         <div className={styles.footerBrand}>
            <span>TaskGravity</span>
            <p>© 2024 TaskGravity Inc. All rights reserved.</p>
         </div>
         <div className={styles.footerLinks}>
            <div className={styles.footerCol}>
               <h4>Product</h4>
               <a href="#">Pricing</a>
               <a href="#">Github</a>
            </div>
            <div className={styles.footerCol}>
               <h4>Support</h4>
               <a href="#">Help Center</a>
               <a href="#">Contact</a>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;
