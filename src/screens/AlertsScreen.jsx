import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const AlertsScreen = () => {
  const [airQualityAlerts, setAirQualityAlerts] = useState(true);
  const [healthAlerts, setHealthAlerts] = useState(true);
  const [governmentAlerts, setGovernmentAlerts] = useState(true);

  return (
    <ScrollView style={styles.container}>
      {/* Current Alerts */}
      <View style={[styles.card, styles.currentAlertsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="warning" size={24} color="#FF5722" />
          <Text style={styles.cardTitle}>Active Alerts</Text>
        </View>
        
        <View style={[styles.alertItem, styles.highPriorityAlert]}>
          <View style={styles.alertHeader}>
            <Icon name="air" size={20} color="#FF5722" />
            <Text style={styles.alertType}>Air Quality Alert</Text>
            <Text style={styles.alertTime}>2 hours ago</Text>
          </View>
          <Text style={styles.alertMessage}>
            High AQI detected in your area (AQI: 162 - Unhealthy)
          </Text>
          <Text style={styles.alertAction}>
            Limit outdoor activities and wear a mask if going outside.
          </Text>
        </View>

        <View style={[styles.alertItem, styles.mediumPriorityAlert]}>
          <View style={styles.alertHeader}>
            <Icon name="favorite" size={20} color="#FF9800" />
            <Text style={styles.alertType}>Health Alert</Text>
            <Text style={styles.alertTime}>1 day ago</Text>
          </View>
          <Text style={styles.alertMessage}>
            You logged breathlessness for 3 consecutive days
          </Text>
          <Text style={styles.alertAction}>
            Consider consulting with your healthcare provider.
          </Text>
        </View>
      </View>

      {/* Recent Alerts */}
      <View style={[styles.card, styles.recentAlertsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="history" size={24} color="#607D8B" />
          <Text style={styles.cardTitle}>Recent Alerts</Text>
        </View>

        <View style={styles.alertItem}>
          <View style={styles.alertHeader}>
            <Icon name="campaign" size={20} color="#2196F3" />
            <Text style={styles.alertType}>Government Alert</Text>
            <Text style={styles.alertTime}>Oct 7, 2025</Text>
          </View>
          <Text style={styles.alertMessage}>
            Smog alert issued for your locality - Expected to last 48 hours
          </Text>
        </View>

        <View style={styles.alertItem}>
          <View style={styles.alertHeader}>
            <Icon name="air" size={20} color="#FF9800" />
            <Text style={styles.alertType}>Air Quality Alert</Text>
            <Text style={styles.alertTime}>Oct 6, 2025</Text>
          </View>
          <Text style={styles.alertMessage}>
            Moderate air quality detected (AQI: 85)
          </Text>
        </View>

        <View style={styles.alertItem}>
          <View style={styles.alertHeader}>
            <Icon name="favorite" size={20} color="#4CAF50" />
            <Text style={styles.alertType}>Health Reminder</Text>
            <Text style={styles.alertTime}>Oct 5, 2025</Text>
          </View>
          <Text style={styles.alertMessage}>
            Good job! No symptoms logged for 5 consecutive days
          </Text>
        </View>
      </View>

      {/* Alert Settings */}
      <View style={[styles.card, styles.settingsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="settings" size={24} color="#9C27B0" />
          <Text style={styles.cardTitle}>Alert Settings</Text>
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Icon name="air" size={24} color="#FF9800" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Air Quality Alerts</Text>
              <Text style={styles.settingDescription}>
                Get notified when AQI exceeds moderate levels
              </Text>
            </View>
          </View>
          <Switch
            value={airQualityAlerts}
            onValueChange={setAirQualityAlerts}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={airQualityAlerts ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Icon name="favorite" size={24} color="#FF6B6B" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Health Alerts</Text>
              <Text style={styles.settingDescription}>
                Reminders for symptom patterns and health tips
              </Text>
            </View>
          </View>
          <Switch
            value={healthAlerts}
            onValueChange={setHealthAlerts}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={healthAlerts ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Icon name="campaign" size={24} color="#2196F3" />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Government Alerts</Text>
              <Text style={styles.settingDescription}>
                Official warnings and public health advisories
              </Text>
            </View>
          </View>
          <Switch
            value={governmentAlerts}
            onValueChange={setGovernmentAlerts}
            trackColor={{false: '#E0E0E0', true: '#2E8B57'}}
            thumbColor={governmentAlerts ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Alert Sensitivity */}
      <View style={[styles.card, styles.sensitivityCard]}>
        <View style={styles.cardHeader}>
          <Icon name="tune" size={24} color="#FF5722" />
          <Text style={styles.cardTitle}>Alert Sensitivity</Text>
        </View>
        
        <View style={styles.sensitivityOptions}>
          <TouchableOpacity style={[styles.sensitivityButton, styles.selectedSensitivity]}>
            <Text style={[styles.sensitivityText, styles.selectedSensitivityText]}>High</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sensitivityButton}>
            <Text style={styles.sensitivityText}>Medium</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sensitivityButton}>
            <Text style={styles.sensitivityText}>Low</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.sensitivityDescription}>
          High sensitivity means you'll receive alerts for moderate air quality levels and minor health pattern changes.
        </Text>
      </View>

      {/* Emergency Contacts */}
      <View style={[styles.card, styles.emergencyCard]}>
        <View style={styles.cardHeader}>
          <Icon name="emergency" size={24} color="#F44336" />
          <Text style={styles.cardTitle}>Emergency Contacts</Text>
        </View>
        
        <TouchableOpacity style={styles.emergencyButton}>
          <Icon name="local-hospital" size={20} color="#F44336" />
          <Text style={styles.emergencyButtonText}>Call Emergency Services</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.emergencyButton}>
          <Icon name="phone" size={20} color="#2196F3" />
          <Text style={styles.emergencyButtonText}>Call Your Doctor</Text>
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
  currentAlertsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF5722',
  },
  alertItem: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  highPriorityAlert: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#FF5722',
  },
  mediumPriorityAlert: {
    backgroundColor: '#FFF3E0',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginLeft: 8,
  },
  alertTime: {
    fontSize: 12,
    color: '#666',
  },
  alertMessage: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  alertAction: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  recentAlertsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#607D8B',
  },
  settingsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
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
  sensitivityCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF5722',
  },
  sensitivityOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sensitivityButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginHorizontal: 4,
    alignItems: 'center',
  },
  selectedSensitivity: {
    backgroundColor: '#2E8B57',
    borderColor: '#2E8B57',
  },
  sensitivityText: {
    fontSize: 14,
    color: '#333',
  },
  selectedSensitivityText: {
    color: 'white',
    fontWeight: '600',
  },
  sensitivityDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  emergencyCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  emergencyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    color: '#333',
  },
});

export default AlertsScreen;