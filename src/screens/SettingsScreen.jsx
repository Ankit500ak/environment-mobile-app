import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);

  return (
    <ScrollView style={styles.container}>
      {/* Profile Section */}
      <View style={[styles.card, styles.profileCard]}>
        <View style={styles.cardHeader}>
          <Icon name="person" size={24} color="#2196F3" />
          <Text style={styles.cardTitle}>Profile Information</Text>
        </View>
        
        <View style={styles.profileAvatar}>
          <Icon name="person" size={48} color="#666" />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Name</Text>
          <TextInput style={styles.textInput} value="Alex Johnson" />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Age</Text>
          <TextInput style={styles.textInput} value="28" keyboardType="numeric" />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Health Conditions</Text>
          <TextInput 
            style={styles.textInput} 
            value="Mild asthma" 
            placeholder="e.g., asthma, diabetes, heart condition"
          />
        </View>
      </View>

      {/* Device Sync */}
      <View style={[styles.card, styles.deviceCard]}>
        <View style={styles.cardHeader}>
          <Icon name="devices" size={24} color="#4CAF50" />
          <Text style={styles.cardTitle}>Device Sync</Text>
        </View>
        
        <View style={styles.deviceItem}>
          <View style={styles.deviceInfo}>
            <Icon name="watch" size={32} color="#4CAF50" />
            <View style={styles.deviceText}>
              <Text style={styles.deviceName}>Apple Watch Series 8</Text>
              <Text style={styles.deviceStatus}>Connected</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon name="more-vert" size={24} color="#666" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.deviceItem}>
          <View style={styles.deviceInfo}>
            <Icon name="smartphone" size={32} color="#FF9800" />
            <View style={styles.deviceText}>
              <Text style={styles.deviceName}>Health App (iPhone)</Text>
              <Text style={styles.deviceStatus}>Syncing</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon name="more-vert" size={24} color="#666" />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity style={styles.addDeviceButton}>
          <Icon name="add" size={20} color="#2E8B57" />
          <Text style={styles.addDeviceText}>Add New Device</Text>
        </TouchableOpacity>
      </View>

      {/* Location Settings */}
      <View style={[styles.card, styles.locationCard]}>
        <View style={styles.cardHeader}>
          <Icon name="location-on" size={24} color="#FF5722" />
          <Text style={styles.cardTitle}>Location Settings</Text>
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Enable Location Access</Text>
            <Text style={styles.settingDescription}>
              Required for local air quality data
            </Text>
          </View>
          <Switch
            value={locationAccess}
            onValueChange={setLocationAccess}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={locationAccess ? '#fff' : '#f4f3f4'}
          />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Manual Location</Text>
          <TextInput 
            style={styles.textInput} 
            value="New York, NY" 
            placeholder="Enter your city"
          />
        </View>
      </View>

      {/* Privacy & Data */}
      <View style={[styles.card, styles.privacyCard]}>
        <View style={styles.cardHeader}>
          <Icon name="security" size={24} color="#9C27B0" />
          <Text style={styles.cardTitle}>Privacy & Data</Text>
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Share Data with Health Providers</Text>
            <Text style={styles.settingDescription}>
              Allow sharing anonymized data for research
            </Text>
          </View>
          <Switch
            value={dataSharing}
            onValueChange={setDataSharing}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={dataSharing ? '#fff' : '#f4f3f4'}
          />
        </View>
        
        <TouchableOpacity style={styles.privacyOption}>
          <Icon name="file-download" size={20} color="#2196F3" />
          <Text style={styles.privacyOptionText}>Download My Data</Text>
          <Icon name="chevron-right" size={20} color="#666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.privacyOption}>
          <Icon name="delete" size={20} color="#F44336" />
          <Text style={styles.privacyOptionText}>Delete All Data</Text>
          <Icon name="chevron-right" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {/* App Preferences */}
      <View style={[styles.card, styles.preferencesCard]}>
        <View style={styles.cardHeader}>
          <Icon name="settings" size={24} color="#607D8B" />
          <Text style={styles.cardTitle}>App Preferences</Text>
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Dark Mode</Text>
            <Text style={styles.settingDescription}>
              Use dark theme for better battery life
            </Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={darkMode ? '#fff' : '#f4f3f4'}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Push Notifications</Text>
            <Text style={styles.settingDescription}>
              Receive alerts and reminders
            </Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={notifications ? '#fff' : '#f4f3f4'}
          />
        </View>
        
        <TouchableOpacity style={styles.preferenceOption}>
          <Icon name="language" size={20} color="#FF9800" />
          <Text style={styles.preferenceOptionText}>Language</Text>
          <View style={styles.preferenceValue}>
            <Text style={styles.preferenceValueText}>English</Text>
            <Icon name="chevron-right" size={20} color="#666" />
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.preferenceOption}>
          <Icon name="update" size={20} color="#4CAF50" />
          <Text style={styles.preferenceOptionText}>App Version</Text>
          <View style={styles.preferenceValue}>
            <Text style={styles.preferenceValueText}>1.0.0</Text>
            <Icon name="chevron-right" size={20} color="#666" />
          </View>
        </TouchableOpacity>
      </View>

      {/* Support */}
      <View style={[styles.card, styles.supportCard]}>
        <View style={styles.cardHeader}>
          <Icon name="help" size={24} color="#FF6B6B" />
          <Text style={styles.cardTitle}>Support</Text>
        </View>
        
        <TouchableOpacity style={styles.supportOption}>
          <Icon name="help-outline" size={20} color="#2196F3" />
          <Text style={styles.supportOptionText}>Help Center</Text>
          <Icon name="chevron-right" size={20} color="#666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.supportOption}>
          <Icon name="feedback" size={20} color="#FF9800" />
          <Text style={styles.supportOptionText}>Send Feedback</Text>
          <Icon name="chevron-right" size={20} color="#666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.supportOption}>
          <Icon name="info" size={20} color="#4CAF50" />
          <Text style={styles.supportOptionText}>About</Text>
          <Icon name="chevron-right" size={20} color="#666" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  profileCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#333',
  },
  deviceCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deviceText: {
    marginLeft: 12,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  deviceStatus: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 2,
  },
  addDeviceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#2E8B57',
    borderRadius: 8,
    borderStyle: 'dashed',
  },
  addDeviceText: {
    fontSize: 14,
    color: '#2E8B57',
    marginLeft: 8,
  },
  locationCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF5722',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  settingDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  privacyCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  privacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  privacyOptionText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  preferencesCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#607D8B',
  },
  preferenceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  preferenceOptionText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  preferenceValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  preferenceValueText: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  supportCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  supportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  supportOptionText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
});

export default SettingsScreen;