// Premium Settings Screen - User preferences & app configuration
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  
  // Animation values
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Premium Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>Settings</Text>
            <Text style={styles.headerSubtitle}>Manage your preferences</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutIcon}>�</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <Animated.View 
          style={[
            styles.profileCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Profile Information</Text>
          </View>
          
          <View style={styles.profileAvatarSection}>
            <View style={styles.profileAvatar}>
              <Text style={styles.avatarText}>AJ</Text>
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Text style={styles.editAvatarIcon}>�</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput 
              style={styles.textInput} 
              value="Alex Johnson"
              placeholderTextColor="#94A3B8"
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Age</Text>
            <TextInput 
              style={styles.textInput} 
              value="28" 
              keyboardType="numeric"
              placeholderTextColor="#94A3B8"
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Health Conditions</Text>
            <TextInput 
              style={[styles.textInput, styles.textInputMultiline]} 
              value="Mild asthma" 
              placeholder="e.g., asthma, diabetes, heart condition"
              placeholderTextColor="#94A3B8"
              multiline
            />
          </View>

          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>💾 Save Profile</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Device Sync */}
        <Animated.View 
          style={[
            styles.deviceCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Device Sync</Text>
            <View style={styles.syncBadge}>
              <Text style={styles.syncBadgeText}>2</Text>
            </View>
          </View>
          
          <View style={styles.deviceItem}>
            <View style={styles.deviceIconWrapper}>
              <Text style={styles.deviceIcon}>⌚</Text>
            </View>
            <View style={styles.deviceInfo}>
              <Text style={styles.deviceName}>Apple Watch Series 8</Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.deviceStatus}>Connected</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.deviceMoreButton}>
              <Text style={styles.moreIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.deviceItem}>
            <View style={styles.deviceIconWrapper}>
              <Text style={styles.deviceIcon}>📱</Text>
            </View>
            <View style={styles.deviceInfo}>
              <Text style={styles.deviceName}>Health App (iPhone)</Text>
              <View style={styles.statusRow}>
                <View style={[styles.statusDot, styles.statusDotSyncing]} />
                <Text style={[styles.deviceStatus, styles.deviceStatusSyncing]}>Syncing...</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.deviceMoreButton}>
              <Text style={styles.moreIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.addDeviceButton}>
            <View style={styles.addDeviceIconWrapper}>
              <Text style={styles.addIcon}>➕</Text>
            </View>
            <Text style={styles.addDeviceText}>Add New Device</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Location Settings */}
        <Animated.View 
          style={[
            styles.locationCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Location Settings</Text>
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconWrapper, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
                <Text style={styles.settingIcon}>📍</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Enable Location Access</Text>
                <Text style={styles.settingDescription}>
                  Required for local air quality data
                </Text>
              </View>
            </View>
            <Switch
              value={locationAccess}
              onValueChange={setLocationAccess}
              trackColor={{false: '#E2E8F0', true: '#22C55E'}}
              thumbColor='#FFFFFF'
              ios_backgroundColor="#E2E8F0"
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>📌 Manual Location</Text>
            <TextInput 
              style={styles.textInput} 
              value="New York, NY" 
              placeholder="Enter your city"
              placeholderTextColor="#94A3B8"
            />
          </View>
        </Animated.View>

        {/* Privacy & Data */}
        <Animated.View 
          style={[
            styles.privacyCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Privacy & Data</Text>
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconWrapper, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
                <Text style={styles.settingIcon}>🔒</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Data Sharing</Text>
                <Text style={styles.settingDescription}>
                  Share anonymized data for research
                </Text>
              </View>
            </View>
            <Switch
              value={dataSharing}
              onValueChange={setDataSharing}
              trackColor={{false: '#E2E8F0', true: '#22C55E'}}
              thumbColor='#FFFFFF'
              ios_backgroundColor="#E2E8F0"
            />
          </View>
          
          <TouchableOpacity style={styles.privacyOption}>
            <View style={styles.optionIconWrapper}>
              <Text style={styles.optionIcon}>💾</Text>
            </View>
            <Text style={styles.optionText}>Download My Data</Text>
            <Text style={styles.chevronIcon}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.privacyOption, styles.privacyOptionLast]}>
            <View style={[styles.optionIconWrapper, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
              <Text style={styles.optionIcon}>🗑️</Text>
            </View>
            <Text style={[styles.optionText, { color: '#EF4444' }]}>Delete All Data</Text>
            <Text style={styles.chevronIcon}>›</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* App Preferences */}
        <Animated.View 
          style={[
            styles.preferencesCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>App Preferences</Text>
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconWrapper, { backgroundColor: 'rgba(30, 41, 59, 0.15)' }]}>
                <Text style={styles.settingIcon}>🌙</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Dark Mode</Text>
                <Text style={styles.settingDescription}>
                  Use dark theme for better battery
                </Text>
              </View>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{false: '#E2E8F0', true: '#22C55E'}}
              thumbColor='#FFFFFF'
              ios_backgroundColor="#E2E8F0"
            />
          </View>
          
          <View style={[styles.settingItem, styles.settingItemLast]}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconWrapper, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
                <Text style={styles.settingIcon}>🔔</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Push Notifications</Text>
                <Text style={styles.settingDescription}>
                  Receive alerts and reminders
                </Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{false: '#E2E8F0', true: '#22C55E'}}
              thumbColor='#FFFFFF'
              ios_backgroundColor="#E2E8F0"
            />
          </View>
          
          <View style={styles.divider} />
          
          <TouchableOpacity style={styles.preferenceOption}>
            <View style={styles.optionIconWrapper}>
              <Text style={styles.optionIcon}>🌐</Text>
            </View>
            <Text style={styles.optionText}>Language</Text>
            <View style={styles.preferenceValue}>
              <Text style={styles.preferenceValueText}>English</Text>
              <Text style={styles.chevronIcon}>›</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.preferenceOption, styles.preferenceOptionLast]}>
            <View style={styles.optionIconWrapper}>
              <Text style={styles.optionIcon}>ℹ️</Text>
            </View>
            <Text style={styles.optionText}>App Version</Text>
            <View style={styles.preferenceValue}>
              <Text style={styles.preferenceValueText}>1.0.0</Text>
              <Text style={styles.chevronIcon}>›</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Support & About */}
        <Animated.View 
          style={[
            styles.supportCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Support & About</Text>
          </View>
          
          <TouchableOpacity style={styles.supportOption}>
            <View style={styles.optionIconWrapper}>
              <Text style={styles.optionIcon}>📚</Text>
            </View>
            <Text style={styles.optionText}>Help Center</Text>
            <Text style={styles.chevronIcon}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.supportOption}>
            <View style={styles.optionIconWrapper}>
              <Text style={styles.optionIcon}>💬</Text>
            </View>
            <Text style={styles.optionText}>Send Feedback</Text>
            <Text style={styles.chevronIcon}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.supportOption, styles.supportOptionLast]}>
            <View style={styles.optionIconWrapper}>
              <Text style={styles.optionIcon}>ℹ️</Text>
            </View>
            <Text style={styles.optionText}>About Air Health</Text>
            <Text style={styles.chevronIcon}>›</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Footer Spacing */}
        <View style={styles.footerSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#64748B',
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: Math.max(width * 0.05, 20),
    paddingHorizontal: Math.max(width * 0.045, 18),
    borderBottomLeftRadius: Math.max(width * 0.07, 28),
    borderBottomRightRadius: Math.max(width * 0.07, 28),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: Math.max(width * 0.07, 28),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: Math.max(width * 0.01, 4),
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: Math.max(width * 0.035, 14),
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  logoutButton: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoutIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Math.max(width * 0.04, 16),
    paddingBottom: Math.max(width * 0.05, 20),
  },
  
  // Profile Card
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: '2%',
    borderRadius: Math.max(width * 0.05, 20),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Math.max(width * 0.04, 16),
    paddingBottom: Math.max(width * 0.03, 12),
    borderBottomWidth: 1.5,
    borderBottomColor: '#F1F5F9',
  },
  sectionTitle: {
    fontSize: Math.max(width * 0.045, 18),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  profileAvatarSection: {
    alignItems: 'center',
    marginBottom: Math.max(width * 0.04, 16),
    position: 'relative',
  },
  profileAvatar: {
    width: Math.max(width * 0.22, 88),
    height: Math.max(width * 0.22, 88),
    backgroundColor: '#3B82F6',
    borderRadius: Math.max(width * 0.11, 44),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  avatarText: {
    fontSize: Math.max(width * 0.09, 36),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: '35%',
    width: Math.max(width * 0.08, 32),
    height: Math.max(width * 0.08, 32),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.04, 16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#F8FAFC',
  },
  editAvatarIcon: {
    fontSize: Math.max(width * 0.04, 16),
  },
  inputGroup: {
    width: '100%',
    marginBottom: Math.max(width * 0.035, 14),
  },
  inputLabel: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '700',
    color: '#475569',
    marginBottom: Math.max(width * 0.02, 8),
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: Math.max(width * 0.03, 12),
    paddingHorizontal: Math.max(width * 0.035, 14),
    paddingVertical: Math.max(width * 0.03, 12),
    fontSize: Math.max(width * 0.038, 15),
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
    fontWeight: '600',
  },
  textInputMultiline: {
    minHeight: Math.max(width * 0.2, 80),
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    borderRadius: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.035, 14),
    alignItems: 'center',
    marginTop: Math.max(width * 0.02, 8),
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  
  // Device Sync Card
  deviceCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: '2%',
    borderRadius: Math.max(width * 0.05, 20),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  syncBadge: {
    width: Math.max(width * 0.065, 26),
    height: Math.max(width * 0.065, 26),
    backgroundColor: '#22C55E',
    borderRadius: Math.max(width * 0.0325, 13),
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncBadgeText: {
    fontSize: Math.max(width * 0.03, 12),
    fontWeight: '900',
    color: '#FFFFFF',
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.03, 12),
    paddingHorizontal: Math.max(width * 0.025, 10),
    backgroundColor: '#F8FAFC',
    borderRadius: Math.max(width * 0.03, 12),
    marginBottom: Math.max(width * 0.025, 10),
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  deviceIconWrapper: {
    width: Math.max(width * 0.13, 52),
    height: Math.max(width * 0.13, 52),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.03, 12),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  deviceIcon: {
    fontSize: Math.max(width * 0.065, 26),
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: Math.max(width * 0.01, 4),
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  statusDot: {
    width: Math.max(width * 0.02, 8),
    height: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.01, 4),
    backgroundColor: '#22C55E',
  },
  statusDotSyncing: {
    backgroundColor: '#FB923C',
  },
  deviceStatus: {
    fontSize: Math.max(width * 0.03, 12),
    color: '#22C55E',
    fontWeight: '600',
  },
  deviceStatusSyncing: {
    color: '#FB923C',
  },
  deviceMoreButton: {
    width: Math.max(width * 0.08, 32),
    height: Math.max(width * 0.08, 32),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.02, 8),
  },
  moreIcon: {
    fontSize: Math.max(width * 0.05, 20),
    color: '#64748B',
  },
  addDeviceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Math.max(width * 0.035, 14),
    marginTop: Math.max(width * 0.02, 8),
    borderWidth: 2,
    borderColor: '#22C55E',
    borderRadius: Math.max(width * 0.03, 12),
    borderStyle: 'dashed',
    backgroundColor: 'rgba(34, 197, 94, 0.05)',
    gap: Math.max(width * 0.02, 8),
  },
  addDeviceIconWrapper: {
    width: Math.max(width * 0.065, 26),
    height: Math.max(width * 0.065, 26),
    backgroundColor: '#22C55E',
    borderRadius: Math.max(width * 0.0325, 13),
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: {
    fontSize: Math.max(width * 0.04, 16),
    color: '#FFFFFF',
  },
  addDeviceText: {
    fontSize: Math.max(width * 0.038, 15),
    color: '#22C55E',
    fontWeight: '700',
  },
  
  // Location Card
  locationCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: '2%',
    borderRadius: Math.max(width * 0.05, 20),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Math.max(width * 0.035, 14),
    paddingBottom: Math.max(width * 0.035, 14),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  settingItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Math.max(width * 0.025, 10),
  },
  settingIconWrapper: {
    width: Math.max(width * 0.1, 40),
    height: Math.max(width * 0.1, 40),
    borderRadius: Math.max(width * 0.025, 10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingIcon: {
    fontSize: Math.max(width * 0.05, 20),
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: Math.max(width * 0.005, 2),
  },
  settingDescription: {
    fontSize: Math.max(width * 0.03, 12),
    color: '#64748B',
    fontWeight: '500',
  },
  
  // Privacy Card
  privacyCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: '2%',
    borderRadius: Math.max(width * 0.05, 20),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  divider: {
    height: 1.5,
    backgroundColor: '#F1F5F9',
    marginVertical: Math.max(width * 0.025, 10),
  },
  privacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Math.max(width * 0.03, 12),
    gap: Math.max(width * 0.025, 10),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  privacyOptionLast: {
    borderBottomWidth: 0,
  },
  optionIconWrapper: {
    width: Math.max(width * 0.1, 40),
    height: Math.max(width * 0.1, 40),
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: Math.max(width * 0.025, 10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIcon: {
    fontSize: Math.max(width * 0.05, 20),
  },
  optionText: {
    fontSize: Math.max(width * 0.038, 15),
    color: '#0F172A',
    flex: 1,
    fontWeight: '600',
  },
  chevronIcon: {
    fontSize: Math.max(width * 0.06, 24),
    color: '#94A3B8',
    fontWeight: '300',
  },
  
  // Preferences Card
  preferencesCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: '2%',
    borderRadius: Math.max(width * 0.05, 20),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  preferenceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Math.max(width * 0.03, 12),
    gap: Math.max(width * 0.025, 10),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  preferenceOptionLast: {
    borderBottomWidth: 0,
  },
  preferenceValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.02, 8),
  },
  preferenceValueText: {
    fontSize: Math.max(width * 0.035, 14),
    color: '#64748B',
    fontWeight: '600',
  },
  
  // Support Card
  supportCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: '2%',
    borderRadius: Math.max(width * 0.05, 20),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  supportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Math.max(width * 0.03, 12),
    gap: Math.max(width * 0.025, 10),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  supportOptionLast: {
    borderBottomWidth: 0,
  },
  
  // Footer Spacing
  footerSpacing: {
    height: Math.max(width * 0.25, 100),
  },
});

export default SettingsScreen;