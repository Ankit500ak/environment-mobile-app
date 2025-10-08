import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const {width} = Dimensions.get('window');

const DashboardScreen = () => {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <ScrollView style={styles.container}>
      {/* Greeting */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingText}>{greeting}, Alex!</Text>
        <Text style={styles.subGreetingText}>Here's your health & air update</Text>
      </View>

      {/* Air Quality Card */}
      <View style={[styles.card, styles.aqiCard]}>
        <View style={styles.cardHeader}>
          <Icon name="air" size={24} color="#FF9500" />
          <Text style={styles.cardTitle}>Air Quality</Text>
        </View>
        <View style={styles.aqiContent}>
          <View style={styles.aqiScore}>
            <Text style={styles.aqiNumber}>82</Text>
            <Text style={styles.aqiLabel}>AQI</Text>
          </View>
          <View style={styles.aqiInfo}>
            <View style={[styles.aqiStatus, {backgroundColor: '#FF9500'}]}>
              <Text style={styles.aqiStatusText}>Moderate</Text>
            </View>
            <Text style={styles.aqiDescription}>PM2.5 is slightly elevated today</Text>
          </View>
        </View>
      </View>

      {/* Health Summary Card */}
      <View style={[styles.card, styles.healthCard]}>
        <View style={styles.cardHeader}>
          <Icon name="favorite" size={24} color="#FF6B6B" />
          <Text style={styles.cardTitle}>Health Summary</Text>
        </View>
        <View style={styles.healthMetrics}>
          <View style={styles.metric}>
            <Icon name="favorite" size={20} color="#FF6B6B" />
            <Text style={styles.metricValue}>72 bpm</Text>
            <Text style={styles.metricLabel}>Heart Rate</Text>
          </View>
          <View style={styles.metric}>
            <Icon name="air" size={20} color="#4ECDC4" />
            <Text style={styles.metricValue}>Normal</Text>
            <Text style={styles.metricLabel}>Respiration</Text>
          </View>
          <View style={styles.metric}>
            <Icon name="directions-walk" size={20} color="#45B7D1" />
            <Text style={styles.metricValue}>6,000</Text>
            <Text style={styles.metricLabel}>Steps Today</Text>
          </View>
        </View>
      </View>

      {/* Tips Section */}
      <View style={[styles.card, styles.tipsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="lightbulb-outline" size={24} color="#FFA726" />
          <Text style={styles.cardTitle}>Today's Tips</Text>
        </View>
        <View style={styles.tips}>
          <Text style={styles.tip}>• Avoid jogging outside between 2–4 PM</Text>
          <Text style={styles.tip}>• Hydrate more today due to air quality</Text>
          <Text style={styles.tip}>• Consider wearing a mask outdoors</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <TouchableOpacity style={[styles.actionButton, styles.primaryAction]}>
          <Icon name="add" size={20} color="white" />
          <Text style={styles.actionButtonText}>Report Symptoms</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.secondaryAction]}>
          <Icon name="location-on" size={20} color="#2E8B57" />
          <Text style={[styles.actionButtonText, {color: '#2E8B57'}]}>Check Hotspots</Text>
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
  greetingSection: {
    marginBottom: 24,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subGreetingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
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
    marginLeft: 8,
    color: '#333',
  },
  aqiCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF9500',
  },
  aqiContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aqiScore: {
    alignItems: 'center',
    marginRight: 20,
  },
  aqiNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF9500',
  },
  aqiLabel: {
    fontSize: 14,
    color: '#666',
  },
  aqiInfo: {
    flex: 1,
  },
  aqiStatus: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  aqiStatusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  aqiDescription: {
    fontSize: 14,
    color: '#666',
  },
  healthCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  healthMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
    textAlign: 'center',
  },
  tipsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FFA726',
  },
  tips: {},
  tip: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  actionsSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  primaryAction: {
    backgroundColor: '#2E8B57',
  },
  secondaryAction: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#2E8B57',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    color: 'white',
  },
});

export default DashboardScreen;