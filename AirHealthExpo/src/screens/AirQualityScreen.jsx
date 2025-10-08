import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';

const {width, height} = Dimensions.get('window');

// Premium Air Quality Screen with redesigned UI
const AirQualityScreen = () => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(30));
  const [pulseAnim] = useState(new Animated.Value(1));
  const [markerPulseAnim] = useState(new Animated.Value(1));
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');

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

    // Pulse animation loop for AQI meter
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Pulse animation for map markers
    Animated.loop(
      Animated.sequence([
        Animated.timing(markerPulseAnim, {
          toValue: 1.5,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(markerPulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const pollutantsData = [
    { name: 'PM2.5', value: 32, unit: 'μg/m³', status: 'Moderate', color: '#FB923C', percentage: 64, icon: '💨', maxValue: 50 },
    { name: 'PM10', value: 58, unit: 'μg/m³', status: 'Moderate', color: '#FCD34D', percentage: 58, icon: '🌫️', maxValue: 100 },
    { name: 'O₃', value: 42, unit: 'ppb', status: 'Good', color: '#22C55E', percentage: 35, icon: '☀️', maxValue: 120 },
    { name: 'NO₂', value: 24, unit: 'ppb', status: 'Good', color: '#22C55E', percentage: 42, icon: '🏭', maxValue: 57 },
    { name: 'SO₂', value: 12, unit: 'ppb', status: 'Good', color: '#22C55E', percentage: 25, icon: '⚗️', maxValue: 48 },
    { name: 'CO', value: 0.3, unit: 'ppm', status: 'Good', color: '#22C55E', percentage: 30, icon: '🚗', maxValue: 1 },
  ];

  const timeframeData = [
    { id: 'today', label: 'Today', hours: '24h' },
    { id: 'week', label: 'Week', hours: '7d' },
    { id: 'month', label: 'Month', hours: '30d' },
  ];

  const nearbyLocations = [
    { name: 'Connaught Place', aqi: 95, distance: '3.2 km', status: 'Moderate' },
    { name: 'Nehru Place', aqi: 122, distance: '5.8 km', status: 'Unhealthy' },
    { name: 'Karol Bagh', aqi: 78, distance: '4.1 km', status: 'Moderate' },
    { name: 'Dwarka', aqi: 68, distance: '12.5 km', status: 'Moderate' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>Air Quality</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>Delhi NCR, India</Text>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
            <Text style={styles.filterIcon}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Current AQI Card - Premium Design */}
        <Animated.View style={[styles.aqiMainCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.aqiCardHeader}>
            <View style={styles.aqiCardHeaderLeft}>
              <View style={styles.aqiCardIconWrapper}>
                <Text style={styles.aqiCardIcon}>🌫️</Text>
              </View>
              <View>
                <Text style={styles.aqiCardTitle}>Live Air Quality Index</Text>
                <View style={styles.updateRow}>
                  <Text style={styles.updateIcon}>🕐</Text>
                  <Text style={styles.aqiCardSubtitle}>Updated 2 mins ago</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.refreshButton} activeOpacity={0.7}>
              <Text style={styles.refreshIcon}>↻</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.aqiMeterContainer}>
            <Animated.View style={[styles.aqiMeter, { transform: [{ scale: pulseAnim }] }]}>
              <View style={styles.aqiMeterRing1} />
              <View style={styles.aqiMeterRing2} />
              <View style={styles.aqiMeterRing3} />
              <View style={styles.aqiMeterCenter}>
                <Text style={styles.aqiMainValue}>82</Text>
                <Text style={styles.aqiMainLabel}>AQI</Text>
              </View>
            </Animated.View>
            <View style={styles.aqiStatusBadge}>
              <Text style={styles.aqiStatusText}>Moderate</Text>
              <Text style={styles.aqiStatusEmoji}>😐</Text>
            </View>
          </View>

          <View style={styles.aqiDescription}>
            <View style={styles.aqiDescIconWrapper}>
              <Text style={styles.aqiDescIcon}>💡</Text>
            </View>
            <View style={styles.aqiDescContent}>
              <Text style={styles.aqiDescTitle}>Health Impact</Text>
              <Text style={styles.aqiDescText}>
                Air quality is acceptable for most. Sensitive individuals should consider limiting prolonged outdoor activities.
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Timeframe Selector */}
        <Animated.View style={[styles.timeframeSelector, { opacity: fadeAnim }]}>
          {timeframeData.map((timeframe) => (
            <TouchableOpacity
              key={timeframe.id}
              style={[
                styles.timeframeButton,
                selectedTimeframe === timeframe.id && styles.timeframeButtonActive
              ]}
              onPress={() => setSelectedTimeframe(timeframe.id)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.timeframeLabel,
                selectedTimeframe === timeframe.id && styles.timeframeLabelActive
              ]}>
                {timeframe.label}
              </Text>
              <Text style={[
                styles.timeframeHours,
                selectedTimeframe === timeframe.id && styles.timeframeHoursActive
              ]}>
                {timeframe.hours}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Pollutants Grid */}
        <Animated.View style={[styles.pollutantsSection, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>🔬</Text>
              </View>
              <Text style={styles.sectionTitle}>Pollutant Levels</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>Details</Text>
              <Text style={styles.viewAllArrow}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.pollutantsGrid}>
            {pollutantsData.map((pollutant, index) => (
              <TouchableOpacity 
                key={index}
                style={[
                  styles.pollutantCard,
                  { borderLeftColor: pollutant.color }
                ]}
                activeOpacity={0.8}
              >
                <View style={styles.pollutantHeader}>
                  <View style={styles.pollutantIconWrapper}>
                    <Text style={styles.pollutantIcon}>{pollutant.icon}</Text>
                  </View>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: pollutant.color }]} />
                </View>
                
                <Text style={styles.pollutantName}>{pollutant.name}</Text>
                
                <View style={styles.pollutantValueRow}>
                  <Text style={styles.pollutantValue}>{pollutant.value}</Text>
                  <Text style={styles.pollutantUnit}>{pollutant.unit}</Text>
                </View>

                <View style={styles.pollutantProgressBar}>
                  <View 
                    style={[
                      styles.pollutantProgressFill, 
                      { width: `${pollutant.percentage}%`, backgroundColor: pollutant.color }
                    ]} 
                  />
                </View>

                <Text style={[styles.pollutantStatus, { color: pollutant.color }]}>
                  {pollutant.status}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* AQI Scale Guide */}
        <Animated.View style={[styles.aqiScaleSection, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>📊</Text>
              </View>
              <Text style={styles.sectionTitle}>AQI Scale Guide</Text>
            </View>
          </View>

          <View style={styles.scaleItems}>
            <View style={styles.scaleItem}>
              <View style={[styles.scaleColorBar, { backgroundColor: '#22C55E' }]} />
              <View style={styles.scaleInfo}>
                <Text style={styles.scaleRange}>0 - 50</Text>
                <Text style={styles.scaleLabel}>Good</Text>
              </View>
              <Text style={styles.scaleEmoji}>😊</Text>
            </View>

            <View style={styles.scaleItem}>
              <View style={[styles.scaleColorBar, { backgroundColor: '#FCD34D' }]} />
              <View style={styles.scaleInfo}>
                <Text style={styles.scaleRange}>51 - 100</Text>
                <Text style={styles.scaleLabel}>Moderate</Text>
              </View>
              <Text style={styles.scaleEmoji}>😐</Text>
            </View>

            <View style={styles.scaleItem}>
              <View style={[styles.scaleColorBar, { backgroundColor: '#FB923C' }]} />
              <View style={styles.scaleInfo}>
                <Text style={styles.scaleRange}>101 - 150</Text>
                <Text style={styles.scaleLabel}>Unhealthy for Sensitive</Text>
              </View>
              <Text style={styles.scaleEmoji}>😷</Text>
            </View>

            <View style={styles.scaleItem}>
              <View style={[styles.scaleColorBar, { backgroundColor: '#EF4444' }]} />
              <View style={styles.scaleInfo}>
                <Text style={styles.scaleRange}>151 - 200</Text>
                <Text style={styles.scaleLabel}>Unhealthy</Text>
              </View>
              <Text style={styles.scaleEmoji}>😨</Text>
            </View>

            <View style={styles.scaleItem}>
              <View style={[styles.scaleColorBar, { backgroundColor: '#A855F7' }]} />
              <View style={styles.scaleInfo}>
                <Text style={styles.scaleRange}>201 - 300</Text>
                <Text style={styles.scaleLabel}>Very Unhealthy</Text>
              </View>
              <Text style={styles.scaleEmoji}>😰</Text>
            </View>

            <View style={styles.scaleItem}>
              <View style={[styles.scaleColorBar, { backgroundColor: '#7F1D1D' }]} />
              <View style={styles.scaleInfo}>
                <Text style={styles.scaleRange}>301+</Text>
                <Text style={styles.scaleLabel}>Hazardous</Text>
              </View>
              <Text style={styles.scaleEmoji}>☠️</Text>
            </View>
          </View>
        </Animated.View>

        {/* Nearby Locations */}
        <Animated.View style={[styles.nearbySection, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>📍</Text>
              </View>
              <Text style={styles.sectionTitle}>Nearby Areas</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>Map</Text>
              <Text style={styles.viewAllArrow}>🗺️</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.nearbyList}>
            {nearbyLocations.map((location, index) => (
              <TouchableOpacity key={index} style={styles.nearbyCard} activeOpacity={0.7}>
                <View style={styles.nearbyLeft}>
                  <Text style={styles.nearbyName}>{location.name}</Text>
                  <View style={styles.nearbyDistanceRow}>
                    <Text style={styles.nearbyDistanceIcon}>📏</Text>
                    <Text style={styles.nearbyDistance}>{location.distance}</Text>
                  </View>
                </View>
                <View style={styles.nearbyRight}>
                  <Text style={[
                    styles.nearbyAQI,
                    { color: location.aqi > 100 ? '#EF4444' : '#FB923C' }
                  ]}>
                    {location.aqi}
                  </Text>
                  <Text style={styles.nearbyStatus}>{location.status}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Interactive Air Quality Map */}
        <Animated.View style={[styles.mapSection, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>🗺️</Text>
              </View>
              <Text style={styles.sectionTitle}>Air Quality Map</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>Fullscreen</Text>
              <Text style={styles.viewAllArrow}>⛶</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mapContainer}>
            {/* Map Background with Grid */}
            <View style={styles.mapBackground}>
              {/* Grid Lines */}
              <View style={styles.mapGrid}>
                {[...Array(8)].map((_, i) => (
                  <View key={`v-${i}`} style={styles.gridLineVertical} />
                ))}
              </View>
              {[...Array(6)].map((_, i) => (
                <View key={`h-${i}`} style={[styles.gridLineHorizontal, { top: `${(i + 1) * 16.67}%` }]} />
              ))}

              {/* Location Markers with AQI Data */}
              <TouchableOpacity style={[styles.mapMarker, { top: '25%', left: '40%' }]} activeOpacity={0.7}>
                <Animated.View style={[styles.markerPulse, { backgroundColor: 'rgba(251, 146, 60, 0.3)', transform: [{ scale: markerPulseAnim }] }]} />
                <View style={[styles.markerPin, { borderColor: '#FB923C', backgroundColor: '#FFF7ED' }]}>
                  <Text style={[styles.markerAQI, { color: '#FB923C' }]}>82</Text>
                </View>
                <View style={styles.markerDot} />
                <View style={[styles.markerLabel, { borderColor: '#FB923C' }]}>
                  <Text style={styles.markerName}>Your Location</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.mapMarker, { top: '45%', left: '60%' }]} activeOpacity={0.7}>
                <Animated.View style={[styles.markerPulse, { backgroundColor: 'rgba(34, 197, 94, 0.3)', transform: [{ scale: markerPulseAnim }] }]} />
                <View style={[styles.markerPin, { borderColor: '#22C55E', backgroundColor: '#F0FDF4' }]}>
                  <Text style={[styles.markerAQI, { color: '#22C55E' }]}>45</Text>
                </View>
                <View style={styles.markerDot} />
                <View style={[styles.markerLabel, { borderColor: '#22C55E' }]}>
                  <Text style={styles.markerName}>Park Area</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.mapMarker, { top: '35%', left: '25%' }]} activeOpacity={0.7}>
                <Animated.View style={[styles.markerPulse, { backgroundColor: 'rgba(239, 68, 68, 0.3)', transform: [{ scale: markerPulseAnim }] }]} />
                <View style={[styles.markerPin, { borderColor: '#EF4444', backgroundColor: '#FEF2F2' }]}>
                  <Text style={[styles.markerAQI, { color: '#EF4444' }]}>156</Text>
                </View>
                <View style={styles.markerDot} />
                <View style={[styles.markerLabel, { borderColor: '#EF4444' }]}>
                  <Text style={styles.markerName}>Industrial</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.mapMarker, { top: '60%', left: '45%' }]} activeOpacity={0.7}>
                <Animated.View style={[styles.markerPulse, { backgroundColor: 'rgba(252, 211, 77, 0.3)', transform: [{ scale: markerPulseAnim }] }]} />
                <View style={[styles.markerPin, { borderColor: '#FCD34D', backgroundColor: '#FFFBEB' }]}>
                  <Text style={[styles.markerAQI, { color: '#D97706' }]}>95</Text>
                </View>
                <View style={styles.markerDot} />
                <View style={[styles.markerLabel, { borderColor: '#FCD34D' }]}>
                  <Text style={styles.markerName}>Downtown</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.mapMarker, { top: '50%', left: '75%' }]} activeOpacity={0.7}>
                <Animated.View style={[styles.markerPulse, { backgroundColor: 'rgba(34, 197, 94, 0.3)', transform: [{ scale: markerPulseAnim }] }]} />
                <View style={[styles.markerPin, { borderColor: '#22C55E', backgroundColor: '#F0FDF4' }]}>
                  <Text style={[styles.markerAQI, { color: '#22C55E' }]}>38</Text>
                </View>
                <View style={styles.markerDot} />
                <View style={[styles.markerLabel, { borderColor: '#22C55E' }]}>
                  <Text style={styles.markerName}>Suburb</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Map Controls */}
            <View style={styles.mapControls}>
              <TouchableOpacity style={styles.mapControlButton} activeOpacity={0.7}>
                <Text style={styles.mapControlIcon}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mapControlButton} activeOpacity={0.7}>
                <Text style={styles.mapControlIcon}>−</Text>
              </TouchableOpacity>
            </View>

            {/* Current Location Button */}
            <TouchableOpacity style={styles.locationButton} activeOpacity={0.7}>
              <Text style={styles.locationButtonIcon}>⊙</Text>
            </TouchableOpacity>

            {/* Map Legend */}
            <View style={styles.mapLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#22C55E' }]} />
                <Text style={styles.legendText}>Good</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#FCD34D' }]} />
                <Text style={styles.legendText}>Moderate</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#FB923C' }]} />
                <Text style={styles.legendText}>Unhealthy</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#EF4444' }]} />
                <Text style={styles.legendText}>Hazardous</Text>
              </View>
            </View>
          </View>
        </Animated.View>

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
    backgroundColor: '#3B82F6',
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: Math.max(width * 0.05, 20),
    paddingHorizontal: Math.max(width * 0.045, 18),
    borderBottomLeftRadius: Math.max(width * 0.07, 28),
    borderBottomRightRadius: Math.max(width * 0.07, 28),
    shadowColor: '#3B82F6',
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
    marginBottom: Math.max(width * 0.015, 6),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  locationIcon: {
    fontSize: Math.max(width * 0.035, 14),
  },
  locationText: {
    fontSize: Math.max(width * 0.035, 14),
    color: '#E0F2FE',
    fontWeight: '600',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.01, 4),
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    paddingHorizontal: Math.max(width * 0.02, 8),
    paddingVertical: Math.max(width * 0.01, 4),
    borderRadius: Math.max(width * 0.01, 4),
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  liveDot: {
    width: Math.max(width * 0.015, 6),
    height: Math.max(width * 0.015, 6),
    borderRadius: Math.max(width * 0.0075, 3),
    backgroundColor: '#EF4444',
  },
  liveText: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '700',
    color: '#EF4444',
    letterSpacing: 0.5,
  },
  filterButton: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: Math.max(width * 0.025, 10),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  filterIcon: {
    fontSize: Math.max(width * 0.05, 20),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Math.max(width * 0.04, 16),
  },
  aqiMainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginBottom: Math.max(width * 0.04, 16),
    marginHorizontal: '2%',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderLeftWidth: 5,
    borderLeftColor: '#FB923C',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  aqiCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Math.max(width * 0.05, 20),
  },
  aqiCardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.03, 12),
    flex: 1,
  },
  aqiCardIconWrapper: {
    width: Math.max(width * 0.12, 48),
    height: Math.max(width * 0.12, 48),
    borderRadius: Math.max(width * 0.06, 24),
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FDBA74',
  },
  aqiCardIcon: {
    fontSize: Math.max(width * 0.06, 24),
  },
  aqiCardTitle: {
    fontSize: Math.max(width * 0.04, 16),
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: Math.max(width * 0.01, 4),
    letterSpacing: 0.3,
  },
  updateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
  },
  updateIcon: {
    fontSize: Math.max(width * 0.025, 10),
  },
  aqiCardSubtitle: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  refreshButton: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#DBEAFE',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#93C5FD',
  },
  refreshIcon: {
    fontSize: Math.max(width * 0.055, 22),
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  aqiMeterContainer: {
    alignItems: 'center',
    marginBottom: Math.max(width * 0.05, 20),
  },
  aqiMeter: {
    width: Math.max(width * 0.5, 200),
    height: Math.max(width * 0.5, 200),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Math.max(width * 0.04, 16),
    position: 'relative',
  },
  aqiMeterRing1: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: Math.max(width * 0.25, 100),
    borderWidth: 1,
    borderColor: 'rgba(251, 146, 60, 0.15)',
  },
  aqiMeterRing2: {
    position: 'absolute',
    width: '90%',
    height: '90%',
    borderRadius: Math.max(width * 0.225, 90),
    backgroundColor: '#FFF7ED',
    borderWidth: 3,
    borderColor: 'rgba(251, 146, 60, 0.4)',
  },
  aqiMeterRing3: {
    position: 'absolute',
    width: '72%',
    height: '72%',
    borderRadius: Math.max(width * 0.18, 72),
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: '#FB923C',
    shadowColor: '#FB923C',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  aqiMeterCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  aqiMainValue: {
    fontSize: Math.max(width * 0.16, 64),
    fontWeight: '900',
    color: '#FB923C',
    letterSpacing: -2,
    textShadowColor: 'rgba(251, 146, 60, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  aqiMainLabel: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '800',
    color: 'rgba(251, 146, 60, 0.8)',
    letterSpacing: 1.5,
    marginTop: Math.max(width * 0.01, 4),
  },
  aqiStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    backgroundColor: '#FB923C',
    paddingHorizontal: Math.max(width * 0.04, 16),
    paddingVertical: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.05, 20),
    shadowColor: '#FB923C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  aqiStatusText: {
    fontSize: Math.max(width * 0.03, 12),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 1.2,
  },
  aqiStatusEmoji: {
    fontSize: Math.max(width * 0.035, 14),
  },
  aqiDescription: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Math.max(width * 0.03, 12),
    backgroundColor: '#FFFBEB',
    padding: Math.max(width * 0.04, 16),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#FCD34D',
    marginTop: Math.max(width * 0.04, 16),
  },
  aqiDescIconWrapper: {
    width: Math.max(width * 0.1, 40),
    height: Math.max(width * 0.1, 40),
    backgroundColor: '#FEF3C7',
    borderRadius: Math.max(width * 0.05, 20),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FCD34D',
  },
  aqiDescIcon: {
    fontSize: Math.max(width * 0.05, 20),
  },
  aqiDescContent: {
    flex: 1,
    gap: Math.max(width * 0.01, 4),
  },
  aqiDescTitle: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '800',
    color: '#92400E',
    letterSpacing: 0.3,
    marginBottom: Math.max(width * 0.005, 2),
  },
  aqiDescText: {
    fontSize: Math.max(width * 0.03, 12),
    lineHeight: Math.max(width * 0.045, 18),
    color: '#78350F',
    fontWeight: '600',
  },
  timeframeSelector: {
    flexDirection: 'row',
    gap: Math.max(width * 0.025, 10),
    marginBottom: Math.max(width * 0.04, 16),
  },
  timeframeButton: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: Math.max(width * 0.03, 12),
    borderRadius: Math.max(width * 0.025, 10),
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  timeframeButtonActive: {
    backgroundColor: '#DBEAFE',
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  timeframeLabel: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '700',
    color: '#64748B',
    marginBottom: Math.max(width * 0.008, 3),
  },
  timeframeLabelActive: {
    color: '#1E40AF',
  },
  timeframeHours: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#94A3B8',
    fontWeight: '600',
  },
  timeframeHoursActive: {
    color: '#3B82F6',
  },
  pollutantsSection: {
    marginBottom: Math.max(width * 0.05, 20),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Math.max(width * 0.04, 16),
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.025, 10),
  },
  sectionIconWrapper: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#F0F9FF',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
  },
  sectionIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  sectionTitle: {
    fontSize: Math.max(width * 0.045, 18),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    backgroundColor: '#E0F2FE',
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#7DD3FC',
  },
  viewAllText: {
    fontSize: Math.max(width * 0.03, 12),
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 0.3,
  },
  viewAllArrow: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#0369A1',
    fontWeight: 'bold',
  },
  pollutantsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Math.max(width * 0.03, 12),
  },
  pollutantCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.04, 16),
    padding: Math.max(width * 0.035, 14),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderLeftWidth: 5,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  pollutantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Math.max(width * 0.025, 10),
  },
  pollutantIconWrapper: {
    width: Math.max(width * 0.1, 40),
    height: Math.max(width * 0.1, 40),
    backgroundColor: '#F8FAFC',
    borderRadius: Math.max(width * 0.05, 20),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  pollutantIcon: {
    fontSize: Math.max(width * 0.05, 20),
  },
  pollutantStatusDot: {
    width: Math.max(width * 0.025, 10),
    height: Math.max(width * 0.025, 10),
    borderRadius: Math.max(width * 0.0125, 5),
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  pollutantName: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: Math.max(width * 0.02, 8),
    letterSpacing: 0.3,
  },
  pollutantValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Math.max(width * 0.01, 4),
    marginBottom: Math.max(width * 0.025, 10),
  },
  pollutantValue: {
    fontSize: Math.max(width * 0.07, 28),
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  pollutantUnit: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  pollutantProgressBar: {
    height: Math.max(width * 0.02, 8),
    backgroundColor: '#F1F5F9',
    borderRadius: Math.max(width * 0.01, 4),
    overflow: 'hidden',
    marginBottom: Math.max(width * 0.02, 8),
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pollutantProgressFill: {
    height: '100%',
    borderRadius: Math.max(width * 0.01, 4),
  },
  pollutantStatus: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  aqiScaleSection: {
    marginBottom: Math.max(width * 0.05, 20),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  scaleItems: {
    gap: Math.max(width * 0.025, 10),
  },
  scaleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: Math.max(width * 0.035, 14),
    borderRadius: Math.max(width * 0.04, 16),
    gap: Math.max(width * 0.035, 14),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderLeftWidth: 6,
  },
  scaleColorBar: {
    width: '15%',
    height: Math.max(width * 0.012, 5),
    borderRadius: Math.max(width * 0.025, 10),
  },
  scaleInfo: {
    flex: 1,
  },
  scaleRange: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: Math.max(width * 0.005, 2),
    letterSpacing: 0.3,
  },
  scaleLabel: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  scaleEmoji: {
    fontSize: Math.max(width * 0.055, 22),
  },
  nearbySection: {
    marginBottom: Math.max(width * 0.05, 20),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  nearbyList: {
    gap: Math.max(width * 0.03, 12),
  },
  nearbyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: Math.max(width * 0.04, 16),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderLeftWidth: 5,
  },
  nearbyLeft: {
    flex: 1,
    gap: Math.max(width * 0.01, 4),
  },
  nearbyName: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  nearbyDistanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  nearbyDistanceIcon: {
    fontSize: Math.max(width * 0.03, 12),
    color: '#64748B',
  },
  nearbyDistance: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  nearbyRight: {
    alignItems: 'flex-end',
    gap: Math.max(width * 0.008, 3),
  },
  nearbyAQI: {
    fontSize: Math.max(width * 0.06, 24),
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  nearbyStatus: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  mapSection: {
    marginBottom: Math.max(width * 0.05, 20),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  mapContainer: {
    height: Math.max(height * 0.35, 280),
    borderRadius: Math.max(width * 0.05, 20),
    overflow: 'hidden',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    position: 'relative',
  },
  mapBackground: {
    flex: 1,
    backgroundColor: '#E0F2FE',
    position: 'relative',
  },
  mapGrid: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  gridLineVertical: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: 'rgba(186, 230, 253, 0.5)',
  },
  gridLineHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(186, 230, 253, 0.5)',
  },
  mapMarker: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 10,
  },
  markerPulse: {
    position: 'absolute',
    width: Math.max(width * 0.16, 64),
    height: Math.max(width * 0.16, 64),
    borderRadius: Math.max(width * 0.08, 32),
    opacity: 0.3,
  },
  markerPin: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    borderRadius: Math.max(width * 0.055, 22),
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    zIndex: 2,
  },
  markerAQI: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  markerDot: {
    position: 'absolute',
    bottom: -4,
    width: Math.max(width * 0.02, 8),
    height: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.01, 4),
    backgroundColor: '#0F172A',
    zIndex: 1,
  },
  markerLabel: {
    marginTop: Math.max(width * 0.015, 6),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Math.max(width * 0.02, 8),
    paddingVertical: Math.max(width * 0.01, 4),
    borderRadius: Math.max(width * 0.015, 6),
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  markerName: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.2,
  },
  mapControls: {
    position: 'absolute',
    top: Math.max(width * 0.025, 10),
    right: Math.max(width * 0.025, 10),
    gap: Math.max(width * 0.02, 8),
    zIndex: 20,
  },
  mapControlButton: {
    width: Math.max(width * 0.1, 40),
    height: Math.max(width * 0.1, 40),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.05, 20),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  mapControlIcon: {
    fontSize: Math.max(width * 0.06, 24),
    fontWeight: '800',
    color: '#3B82F6',
  },
  locationButton: {
    position: 'absolute',
    bottom: Math.max(width * 0.025, 10),
    right: Math.max(width * 0.025, 10),
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#3B82F6',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 20,
  },
  locationButtonIcon: {
    fontSize: Math.max(width * 0.055, 22),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  mapLegend: {
    position: 'absolute',
    bottom: Math.max(width * 0.025, 10),
    left: Math.max(width * 0.025, 10),
    flexDirection: 'row',
    gap: Math.max(width * 0.02, 8),
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    zIndex: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.01, 4),
  },
  legendDot: {
    width: Math.max(width * 0.022, 9),
    height: Math.max(width * 0.022, 9),
    borderRadius: Math.max(width * 0.011, 4.5),
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  legendText: {
    fontSize: Math.max(width * 0.022, 8.5),
    fontWeight: '800',
    color: '#475569',
    letterSpacing: 0.2,
  },
  footerSpacing: {
    height: Platform.OS === 'ios' ? 110 : 95,
  },
});

export default AirQualityScreen;
