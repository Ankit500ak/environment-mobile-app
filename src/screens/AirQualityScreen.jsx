import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const {width} = Dimensions.get('window');

const AirQualityScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Live AQI Meter */}
      <View style={[styles.card, styles.aqiMeterCard]}>
        <Text style={styles.cardTitle}>Live Air Quality Index</Text>
        <View style={styles.aqiMeter}>
          <View style={styles.aqiCircle}>
            <Text style={styles.aqiValue}>82</Text>
            <Text style={styles.aqiStatus}>Moderate</Text>
          </View>
          <View style={styles.aqiScale}>
            <View style={[styles.scaleItem, {backgroundColor: '#00E400'}]}>
              <Text style={styles.scaleText}>Good (0-50)</Text>
            </View>
            <View style={[styles.scaleItem, {backgroundColor: '#FFFF00'}]}>
              <Text style={styles.scaleText}>Moderate (51-100)</Text>
            </View>
            <View style={[styles.scaleItem, {backgroundColor: '#FF7E00'}]}>
              <Text style={styles.scaleText}>Unhealthy for Sensitive (101-150)</Text>
            </View>
            <View style={[styles.scaleItem, {backgroundColor: '#FF0000'}]}>
              <Text style={styles.scaleText}>Unhealthy (151-200)</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Map Placeholder */}
      <View style={[styles.card, styles.mapCard]}>
        <View style={styles.cardHeader}>
          <Icon name="map" size={24} color="#45B7D1" />
          <Text style={styles.cardTitle}>Air Quality Map</Text>
        </View>
        <View style={styles.mapPlaceholder}>
          <Icon name="map" size={48} color="#ccc" />
          <Text style={styles.mapText}>Interactive map will show here</Text>
          <Text style={styles.mapSubtext}>Tap locations for detailed air data</Text>
        </View>
      </View>

      {/* Pollutant Breakdown */}
      <View style={[styles.card, styles.pollutantCard]}>
        <Text style={styles.cardTitle}>Pollutant Breakdown</Text>
        <View style={styles.pollutants}>
          <View style={styles.pollutantItem}>
            <Text style={styles.pollutantName}>PM2.5</Text>
            <View style={styles.pollutantBar}>
              <View style={[styles.pollutantFill, {width: '65%', backgroundColor: '#FF9500'}]} />
            </View>
            <Text style={styles.pollutantValue}>32 μg/m³</Text>
          </View>
          <View style={styles.pollutantItem}>
            <Text style={styles.pollutantName}>PM10</Text>
            <View style={styles.pollutantBar}>
              <View style={[styles.pollutantFill, {width: '45%', backgroundColor: '#FFFF00'}]} />
            </View>
            <Text style={styles.pollutantValue}>58 μg/m³</Text>
          </View>
          <View style={styles.pollutantItem}>
            <Text style={styles.pollutantName}>CO₂</Text>
            <View style={styles.pollutantBar}>
              <View style={[styles.pollutantFill, {width: '30%', backgroundColor: '#00E400'}]} />
            </View>
            <Text style={styles.pollutantValue}>410 ppm</Text>
          </View>
          <View style={styles.pollutantItem}>
            <Text style={styles.pollutantName}>NO₂</Text>
            <View style={styles.pollutantBar}>
              <View style={[styles.pollutantFill, {width: '55%', backgroundColor: '#FF9500'}]} />
            </View>
            <Text style={styles.pollutantValue}>24 ppb</Text>
          </View>
        </View>
      </View>

      {/* Forecast */}
      <View style={[styles.card, styles.forecastCard]}>
        <View style={styles.cardHeader}>
          <Icon name="trending-up" size={24} color="#9C27B0" />
          <Text style={styles.cardTitle}>24-Hour Forecast</Text>
        </View>
        <View style={styles.forecast}>
          <View style={styles.forecastItem}>
            <Text style={styles.forecastTime}>Now</Text>
            <View style={[styles.forecastAqi, {backgroundColor: '#FF9500'}]} />
            <Text style={styles.forecastValue}>82</Text>
          </View>
          <View style={styles.forecastItem}>
            <Text style={styles.forecastTime}>3 PM</Text>
            <View style={[styles.forecastAqi, {backgroundColor: '#FF7E00'}]} />
            <Text style={styles.forecastValue}>95</Text>
          </View>
          <View style={styles.forecastItem}>
            <Text style={styles.forecastTime}>6 PM</Text>
            <View style={[styles.forecastAqi, {backgroundColor: '#FF7E00'}]} />
            <Text style={styles.forecastValue}>110</Text>
          </View>
          <View style={styles.forecastItem}>
            <Text style={styles.forecastTime}>9 PM</Text>
            <View style={[styles.forecastAqi, {backgroundColor: '#FFFF00'}]} />
            <Text style={styles.forecastValue}>88</Text>
          </View>
        </View>
      </View>

      {/* Health Advice */}
      <View style={[styles.card, styles.adviceCard]}>
        <View style={styles.cardHeader}>
          <Icon name="health-and-safety" size={24} color="#FF6B6B" />
          <Text style={styles.cardTitle}>Health Advice</Text>
        </View>
        <Text style={styles.adviceText}>
          People with asthma or respiratory conditions should consider limiting prolonged outdoor activities.
        </Text>
        <Text style={styles.adviceText}>
          Air quality may worsen during evening hours. Plan outdoor activities for morning.
        </Text>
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
  aqiMeterCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF9500',
  },
  aqiMeter: {
    alignItems: 'center',
  },
  aqiCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#FF9500',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  aqiValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF9500',
  },
  aqiStatus: {
    fontSize: 14,
    color: '#666',
  },
  aqiScale: {
    width: '100%',
  },
  scaleItem: {
    padding: 8,
    marginVertical: 2,
    borderRadius: 6,
  },
  scaleText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  mapCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#45B7D1',
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  mapSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  pollutantCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  pollutants: {},
  pollutantItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pollutantName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    width: 50,
  },
  pollutantBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 12,
  },
  pollutantFill: {
    height: '100%',
    borderRadius: 4,
  },
  pollutantValue: {
    fontSize: 12,
    color: '#666',
    width: 60,
    textAlign: 'right',
  },
  forecastCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  forecast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  forecastItem: {
    alignItems: 'center',
  },
  forecastTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  forecastAqi: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 8,
  },
  forecastValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  adviceCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  adviceText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default AirQualityScreen;