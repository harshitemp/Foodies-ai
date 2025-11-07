import React, { useState } from 'react';
import './SystemSettings.css';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    platformName: 'FoodExpress',
    commissionRate: 15,
    taxRate: 5,
    deliveryFee: 40,
    minOrderAmount: 150,
    supportEmail: 'support@foodexpress.com',
    supportPhone: '+91 9876543210',
    maintenanceMode: false,
    allowNewRegistrations: true
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    orderAlerts: true,
    paymentAlerts: true,
    systemAlerts: true,
    marketingEmails: false
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to the backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="system-settings">
      <div className="page-header">
        <h1>System Settings</h1>
        <p>Configure platform settings and preferences</p>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h3>General Settings</h3>
          <div className="settings-grid">
            <div className="setting-item">
              <label>Platform Name</label>
              <input
                type="text"
                value={settings.platformName}
                onChange={(e) => handleSettingChange('platformName', e.target.value)}
              />
            </div>
            <div className="setting-item">
              <label>Commission Rate (%)</label>
              <input
                type="number"
                value={settings.commissionRate}
                onChange={(e) => handleSettingChange('commissionRate', Number(e.target.value))}
                min="0"
                max="30"
              />
            </div>
            <div className="setting-item">
              <label>Tax Rate (%)</label>
              <input
                type="number"
                value={settings.taxRate}
                onChange={(e) => handleSettingChange('taxRate', Number(e.target.value))}
                min="0"
                max="20"
              />
            </div>
            <div className="setting-item">
              <label>Delivery Fee (₹)</label>
              <input
                type="number"
                value={settings.deliveryFee}
                onChange={(e) => handleSettingChange('deliveryFee', Number(e.target.value))}
                min="0"
              />
            </div>
            <div className="setting-item">
              <label>Minimum Order Amount (₹)</label>
              <input
                type="number"
                value={settings.minOrderAmount}
                onChange={(e) => handleSettingChange('minOrderAmount', Number(e.target.value))}
                min="0"
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>Contact Information</h3>
          <div className="settings-grid">
            <div className="setting-item">
              <label>Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => handleSettingChange('supportEmail', e.target.value)}
              />
            </div>
            <div className="setting-item">
              <label>Support Phone</label>
              <input
                type="tel"
                value={settings.supportPhone}
                onChange={(e) => handleSettingChange('supportPhone', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>System Configuration</h3>
          <div className="settings-grid">
            <div className="setting-item toggle">
              <label>
                Maintenance Mode
                <span className="description">Put the platform in maintenance mode</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item toggle">
              <label>
                Allow New Registrations
                <span className="description">Allow new users and restaurants to register</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.allowNewRegistrations}
                  onChange={(e) => handleSettingChange('allowNewRegistrations', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>Notification Preferences</h3>
          <div className="settings-grid">
            <div className="setting-item toggle">
              <label>
                Email Notifications
                <span className="description">Receive email notifications</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.emailNotifications}
                  onChange={(e) => handleNotificationChange('emailNotifications', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item toggle">
              <label>
                Order Alerts
                <span className="description">Receive alerts for new orders</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.orderAlerts}
                  onChange={(e) => handleNotificationChange('orderAlerts', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item toggle">
              <label>
                Payment Alerts
                <span className="description">Receive alerts for payments</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.paymentAlerts}
                  onChange={(e) => handleNotificationChange('paymentAlerts', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item toggle">
              <label>
                System Alerts
                <span className="description">Receive system alerts</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.systemAlerts}
                  onChange={(e) => handleNotificationChange('systemAlerts', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item toggle">
              <label>
                Marketing Emails
                <span className="description">Receive marketing emails</span>
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.marketingEmails}
                  onChange={(e) => handleNotificationChange('marketingEmails', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn-primary" onClick={handleSaveSettings}>
            Save Settings
          </button>
          <button className="btn-secondary">
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;