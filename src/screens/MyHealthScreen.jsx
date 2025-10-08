import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const MyHealthScreen = () => {
  const [symptomText, setSymptomText] = useState('');

  return (
    <ScrollView style={styles.container}>
      {/* Vitals Overview */}
      <View style={[styles.card, styles.vitalsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="favorite" size={24} color="#FF6B6B" />
          <Text style={styles.cardTitle}>Today's Vitals</Text>
        </View>
        <View style={styles.vitalsGrid}>
          <View style={styles.vitalItem}>
            <Icon name="favorite" size={32} color="#FF6B6B" />
            <Text style={styles.vitalValue}>72</Text>
            <Text style={styles.vitalUnit}>bpm</Text>
            <Text style={styles.vitalLabel}>Heart Rate</Text>
          </View>
          <View style={styles.vitalItem}>
            <Icon name="compress" size={32} color="#9C27B0" />
            <Text style={styles.vitalValue}>120/80</Text>
            <Text style={styles.vitalUnit}>mmHg</Text>
            <Text style={styles.vitalLabel}>Blood Pressure</Text>
          </View>
          <View style={styles.vitalItem}>
            <Icon name="air" size={32} color="#4ECDC4" />
            <Text style={styles.vitalValue}>98</Text>
            <Text style={styles.vitalUnit}>%</Text>
            <Text style={styles.vitalLabel}>Oxygen Level</Text>
          </View>
          <View style={styles.vitalItem}>
            <Icon name="directions-walk" size={32} color="#45B7D1" />
            <Text style={styles.vitalValue}>6,247</Text>
            <Text style={styles.vitalUnit}>steps</Text>
            <Text style={styles.vitalLabel}>Daily Steps</Text>
          </View>
        </View>
      </View>

      {/* Symptom Tracker */}
      <View style={[styles.card, styles.symptomCard]}>
        <View style={styles.cardHeader}>
          <Icon name="edit" size={24} color="#FFA726" />
          <Text style={styles.cardTitle}>Log Symptoms</Text>
        </View>
        <View style={styles.symptomButtons}>
          <TouchableOpacity style={styles.symptomButton}>
            <Text style={styles.symptomButtonText}>Cough</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.symptomButton}>
            <Text style={styles.symptomButtonText}>Fatigue</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.symptomButton}>
            <Text style={styles.symptomButtonText}>Breathlessness</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.symptomButton}>
            <Text style={styles.symptomButtonText}>Headache</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={styles.symptomInput}
          placeholder="Add custom symptom or notes..."
          value={symptomText}
          onChangeText={setSymptomText}
          multiline
        />
        <TouchableOpacity style={styles.logButton}>
          <Text style={styles.logButtonText}>Log Today's Symptoms</Text>
        </TouchableOpacity>
      </View>

      {/* Health Trends */}
      <View style={[styles.card, styles.trendsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="trending-up" size={24} color="#00BCD4" />
          <Text style={styles.cardTitle}>7-Day Trends</Text>
        </View>
        <View style={styles.trendItem}>
          <Text style={styles.trendLabel}>Heart Rate Variability</Text>
          <View style={styles.trendBar}>
            <View style={[styles.trendFill, {width: '75%', backgroundColor: '#4CAF50'}]} />
          </View>
          <Text style={styles.trendValue}>Good</Text>
        </View>
        <View style={styles.trendItem}>
          <Text style={styles.trendLabel}>Sleep Quality</Text>
          <View style={styles.trendBar}>
            <View style={[styles.trendFill, {width: '60%', backgroundColor: '#FF9800'}]} />
          </View>
          <Text style={styles.trendValue}>Moderate</Text>
        </View>
        <View style={styles.trendItem}>
          <Text style={styles.trendLabel}>Activity Level</Text>
          <View style={styles.trendBar}>
            <View style={[styles.trendFill, {width: '85%', backgroundColor: '#4CAF50'}]} />
          </View>
          <Text style={styles.trendValue}>Excellent</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={[styles.card, styles.actionsCard]}>
        <View style={styles.cardHeader}>
          <Icon name="medical-services" size={24} color="#E91E63" />
          <Text style={styles.cardTitle}>Health Actions</Text>
        </View>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="share" size={20} color="#2E8B57" />
            <Text style={styles.actionButtonText}>Share Report</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="calendar-today" size={20} color="#2E8B57" />
            <Text style={styles.actionButtonText}>Set Reminder</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Entries */}
      <View style={[styles.card, styles.historyCard]}>
        <View style={styles.cardHeader}>
          <Icon name="history" size={24} color="#607D8B" />
          <Text style={styles.cardTitle}>Recent Entries</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyDate}>Oct 7, 2025</Text>
          <Text style={styles.historySymptom}>Mild cough, fatigue</Text>
          <Text style={styles.historyNote}>AQI was 95 - moderate</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyDate}>Oct 6, 2025</Text>
          <Text style={styles.historySymptom}>No symptoms</Text>
          <Text style={styles.historyNote}>Good air quality day</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyDate}>Oct 5, 2025</Text>
          <Text style={styles.historySymptom}>Headache</Text>
          <Text style={styles.historyNote}>High pollution alert</Text>
        </View>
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
  vitalsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vitalItem: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
  },
  vitalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  vitalUnit: {
    fontSize: 12,
    color: '#666',
  },
  vitalLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  symptomCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FFA726',
  },
  symptomButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  symptomButton: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    margin: 4,
  },
  symptomButtonText: {
    fontSize: 12,
    color: '#1976D2',
  },
  symptomInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  logButton: {
    backgroundColor: '#2E8B57',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  trendsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#00BCD4',
  },
  trendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  trendLabel: {
    fontSize: 14,
    color: '#333',
    width: 100,
  },
  trendBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 12,
  },
  trendFill: {
    height: '100%',
    borderRadius: 4,
  },
  trendValue: {
    fontSize: 12,
    color: '#666',
    width: 60,
  },
  actionsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#E91E63',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginHorizontal: 4,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#2E8B57',
    borderRadius: 8,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#2E8B57',
    marginLeft: 8,
  },
  historyCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#607D8B',
  },
  historyItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingVertical: 12,
  },
  historyDate: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  historySymptom: {
    fontSize: 14,
    color: '#333',
    marginTop: 4,
  },
  historyNote: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});

export default MyHealthScreen;