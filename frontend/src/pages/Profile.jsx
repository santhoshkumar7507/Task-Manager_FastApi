import React from 'react';
import { useAuth } from '../store/AuthContext';
import styles from '../styles/Auth.module.css';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className={styles.authContainer} style={{ minHeight: 'auto' }}>
       <div className={styles.authCard} style={{ maxWidth: '600px' }}>
          <div className={styles.authHeader}>
             <div className={styles.logoIcon}>
                {user?.username?.charAt(0).toUpperCase()}
             </div>
             <h1>User Profile</h1>
             <p>Manage your account settings and preferences.</p>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
             <div className={styles.inputGroup}>
                <label style={{ color: 'var(--text-muted)' }}>Username</label>
                <div className={styles.inputWrapper}>
                   <input type="text" value={user?.username} disabled />
                </div>
             </div>
             <div className={styles.inputGroup}>
                <label style={{ color: 'var(--text-muted)' }}>Email (Hidden for Demo)</label>
                <div className={styles.inputWrapper}>
                   <input type="text" value="user@taskgravity.com" disabled />
                </div>
             </div>
             <div className={styles.inputGroup}>
                <label style={{ color: 'var(--text-muted)' }}>Role</label>
                <div className={styles.inputWrapper}>
                   <input type="text" value={user?.role || 'User'} disabled />
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Profile;
