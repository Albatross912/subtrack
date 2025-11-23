import React, { useState } from 'react';
import { User } from '../types';
import { EditIcon, LogOutIcon, MailIcon, SmartphoneIcon, CheckIcon, SettingsIcon, BellIcon, AlertTriangleIcon, ShieldIcon, SunIcon, MoonIcon } from './Icons';
import { useTheme } from './ThemeContext';

interface ProfileViewProps {
  user: User;
  onLogout: () => void;
  onUpdateProfile: (updatedUser: User) => void;
  onOpenSupport?: () => void;
  onOpenAdmin?: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout, onUpdateProfile, onOpenSupport, onOpenAdmin }) => {
  const { theme, toggleTheme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
  });
  const [preferences, setPreferences] = useState({
      emailAlerts: user.preferences?.emailAlerts ?? true,
      smsAlerts: user.preferences?.smsAlerts ?? true
  });

  const handleSubmit = () => {
    onUpdateProfile({
        ...user,
        name: formData.name,
        email: formData.email
    });
    setIsEditing(false);
  };

  const togglePreference = (key: 'emailAlerts' | 'smsAlerts') => {
      const newPrefs = { ...preferences, [key]: !preferences[key] };
      setPreferences(newPrefs);
      onUpdateProfile({
          ...user,
          preferences: {
              ...user.preferences,
              pushNotifications: true, // Default
              ...newPrefs
          }
      });
  };

  return (
    <div className="animate-fade-in pb-24">
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-xl font-bold text-app-text-main">Account</h2>
         
         <div className="flex gap-3">
            {/* Theme Toggle */}
            <button 
                onClick={toggleTheme}
                className="bg-app-card border border-app-border w-9 h-9 rounded-full flex items-center justify-center text-app-text-muted hover:text-app-primary transition-colors shadow-sm"
            >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <button 
                onClick={() => isEditing ? handleSubmit() : setIsEditing(true)}
                className="text-app-primary text-sm font-medium flex items-center gap-2 bg-app-primary/10 px-3 py-1.5 rounded-full active:scale-95 transition-transform"
            >
                {isEditing ? (
                    <>Save <CheckIcon /></>
                ) : (
                    <>Edit <EditIcon /></>
                )}
            </button>
         </div>
      </div>

      {/* Avatar Section */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-app-card relative mb-3 shadow-xl">
            <img 
                src={user.avatarUrl || "https://picsum.photos/100/100"} 
                alt="Profile" 
                className="w-full h-full object-cover"
            />
        </div>
        {!isEditing ? (
            <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-app-text-main">{user.name}</h1>
                {user.role === 'ADMIN' && (
                    <span className="bg-app-primary text-[10px] px-2 py-0.5 rounded text-white font-bold">ADMIN</span>
                )}
            </div>
        ) : (
            <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="bg-app-card border border-app-border rounded-lg px-3 py-1 text-center text-lg font-bold text-app-text-main focus:outline-none focus:border-app-primary"
            />
        )}
        <p className="text-app-text-muted text-sm">Member since 2023</p>
      </div>

      {/* Details Section */}
      <div className="space-y-4 mb-8">
        <div className="bg-app-card rounded-2xl p-4 border border-app-border shadow-sm">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-app-surface flex items-center justify-center text-app-text-muted">
                    <SmartphoneIcon />
                </div>
                <div className="flex-1">
                    <p className="text-app-text-muted text-xs uppercase tracking-wider font-medium">Mobile Number</p>
                    <p className="text-app-text-main font-medium font-mono">+91 {user.phoneNumber}</p>
                </div>
                <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-1 rounded-md border border-green-500/20">VERIFIED</span>
            </div>
        </div>

        <div className="bg-app-card rounded-2xl p-4 border border-app-border shadow-sm">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-app-surface flex items-center justify-center text-app-text-muted">
                    <MailIcon />
                </div>
                <div className="flex-1">
                    <p className="text-app-text-muted text-xs uppercase tracking-wider font-medium">Email Address</p>
                    {!isEditing ? (
                         <p className="text-app-text-main font-medium">{user.email}</p>
                    ) : (
                        <input 
                            type="email" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-app-surface border border-app-border rounded px-2 py-1 text-app-text-main text-sm focus:outline-none focus:border-app-primary mt-1"
                        />
                    )}
                </div>
            </div>
        </div>
      </div>

      {/* Notification Settings */}
      <h3 className="text-app-text-muted text-sm font-medium mb-3 uppercase tracking-wider">Notifications</h3>
      <div className="bg-app-card rounded-2xl border border-app-border overflow-hidden mb-8 shadow-sm">
        <div className="p-4 flex items-center justify-between border-b border-app-border">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-app-surface flex items-center justify-center text-app-text-muted"><MailIcon /></div>
                <span className="text-app-text-main font-medium">Email Alerts</span>
            </div>
            <button 
                onClick={() => togglePreference('emailAlerts')}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${preferences.emailAlerts ? 'bg-app-primary' : 'bg-gray-600'}`}
            >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${preferences.emailAlerts ? 'translate-x-6' : ''}`}></div>
            </button>
        </div>
        <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-app-surface flex items-center justify-center text-app-text-muted"><SmartphoneIcon /></div>
                <span className="text-app-text-main font-medium">SMS Alerts</span>
            </div>
            <button 
                onClick={() => togglePreference('smsAlerts')}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${preferences.smsAlerts ? 'bg-app-primary' : 'bg-gray-600'}`}
            >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${preferences.smsAlerts ? 'translate-x-6' : ''}`}></div>
            </button>
        </div>
      </div>

      {/* Settings & Actions */}
      <h3 className="text-app-text-muted text-sm font-medium mb-3 uppercase tracking-wider">Support & Security</h3>
      <div className="bg-app-card rounded-2xl border border-app-border overflow-hidden mb-8 shadow-sm">
        
        {user.role === 'ADMIN' && (
            <button 
                onClick={onOpenAdmin}
                className="w-full p-4 flex items-center justify-between hover:bg-app-surface transition-colors border-b border-app-border bg-app-primary/5"
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-app-primary/10 flex items-center justify-center text-app-primary"><ShieldIcon /></div>
                    <span className="text-app-primary font-bold">Admin Dashboard</span>
                </div>
                <svg className="w-5 h-5 text-app-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
        )}

        <button 
            onClick={onOpenSupport}
            className="w-full p-4 flex items-center justify-between hover:bg-app-surface transition-colors border-b border-app-border"
        >
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-app-surface flex items-center justify-center text-orange-500"><AlertTriangleIcon /></div>
                <span className="text-app-text-main font-medium">Help & Support</span>
            </div>
            <svg className="w-5 h-5 text-app-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>

        <button className="w-full p-4 flex items-center justify-between hover:bg-app-surface transition-colors border-b border-app-border">
            <span className="text-app-text-main font-medium pl-11">Login Activity</span>
            <svg className="w-5 h-5 text-app-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
        <button className="w-full p-4 flex items-center justify-between hover:bg-app-surface transition-colors">
            <span className="text-app-text-main font-medium pl-11">Privacy Settings</span>
            <svg className="w-5 h-5 text-app-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>

      <button 
        onClick={onLogout}
        className="w-full bg-red-500/10 border border-red-500/20 text-red-500 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors"
      >
        <LogOutIcon />
        Log Out
      </button>

    </div>
  );
};

export default ProfileView;