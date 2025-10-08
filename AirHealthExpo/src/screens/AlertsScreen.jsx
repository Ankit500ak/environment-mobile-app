import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';

const {width, height} = Dimensions.get('window');

// Premium Alerts Screen - Air quality alerts & notifications
const AlertsScreen = () => {
  const [airQualityAlerts, setAirQualityAlerts] = useState(true);
  const [healthAlerts, setHealthAlerts] = useState(true);
  const [governmentAlerts, setGovernmentAlerts] = useState(true);
  const [sensitivity, setSensitivity] = useState('high');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(30));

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
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>Alerts</Text>
            <View style={styles.badgeRow}>
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeNumber}>3</Text>
              </View>
              <Text style={styles.badgeText}>Active Notifications</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.settingsButton} activeOpacity={0.7}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Alert Summary Cards */}
        <Animated.View style={[styles.summaryContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <TouchableOpacity style={[styles.summaryCard, { borderLeftColor: '#EF4444' }]} activeOpacity={0.7}>
            <View style={styles.summaryIconWrapper}>
              <Text style={styles.summaryIcon}>🚨</Text>
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryValue}>2</Text>
              <Text style={styles.summaryLabel}>Critical</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.summaryCard, { borderLeftColor: '#FB923C' }]} activeOpacity={0.7}>
            <View style={styles.summaryIconWrapper}>
              <Text style={styles.summaryIcon}>⚠️</Text>
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryValue}>1</Text>
              <Text style={styles.summaryLabel}>Warning</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.summaryCard, { borderLeftColor: '#3B82F6' }]} activeOpacity={0.7}>
            <View style={styles.summaryIconWrapper}>
              <Text style={styles.summaryIcon}>ℹ️</Text>
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryValue}>8</Text>
              <Text style={styles.summaryLabel}>Info</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Active Alerts */}
        <Animated.View style={[styles.alertsCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>🔔</Text>
              </View>
              <Text style={styles.sectionTitle}>Active Alerts</Text>
            </View>
            <TouchableOpacity style={styles.clearAllButton} activeOpacity={0.7}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.alertsList}>
            <TouchableOpacity style={[styles.alertItem, styles.criticalAlert]} activeOpacity={0.7}>
              <View style={styles.alertLeft}>
                <View style={[styles.alertIconWrapper, { backgroundColor: '#FEE2E2', borderColor: '#FCA5A5' }]}>
                  <Text style={styles.alertIcon}>🌫️</Text>
                </View>
              </View>
              <View style={styles.alertContent}>
                <View style={styles.alertTop}>
                  <View style={[styles.alertBadge, { backgroundColor: '#EF4444' }]}>
                    <Text style={styles.alertBadgeText}>CRITICAL</Text>
                  </View>
                  <Text style={styles.alertTime}>2 hours ago</Text>
                </View>
                <Text style={styles.alertTitle}>High AQI Detected</Text>
                <Text style={styles.alertMessage}>
                  Air Quality Index in your area: <Text style={styles.alertHighlight}>162 (Unhealthy)</Text>
                </Text>
                <View style={styles.alertAction}>
                  <View style={styles.actionIconWrapper}>
                    <Text style={styles.actionIcon}>⚠️</Text>
                  </View>
                  <Text style={styles.actionText}>
                    Limit outdoor activities and wear N95 mask if going outside
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.alertItem, styles.warningAlert]} activeOpacity={0.7}>
              <View style={styles.alertLeft}>
                <View style={[styles.alertIconWrapper, { backgroundColor: '#FFF7ED', borderColor: '#FED7AA' }]}>
                  <Text style={styles.alertIcon}>❤️</Text>
                </View>
              </View>
              <View style={styles.alertContent}>
                <View style={styles.alertTop}>
                  <View style={[styles.alertBadge, { backgroundColor: '#FB923C' }]}>
                    <Text style={styles.alertBadgeText}>WARNING</Text>
                  </View>
                  <Text style={styles.alertTime}>1 day ago</Text>
                </View>
                <Text style={styles.alertTitle}>Health Pattern Alert</Text>
                <Text style={styles.alertMessage}>
                  You logged <Text style={styles.alertHighlight}>breathlessness for 3 consecutive days</Text>
                </Text>
                <View style={styles.alertAction}>
                  <View style={styles.actionIconWrapper}>
                    <Text style={styles.actionIcon}>👨‍⚕️</Text>
                  </View>
                  <Text style={styles.actionText}>
                    Consider consulting with your healthcare provider
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.alertItem, styles.infoAlert]} activeOpacity={0.7}>
              <View style={styles.alertLeft}>
                <View style={[styles.alertIconWrapper, { backgroundColor: '#DBEAFE', borderColor: '#93C5FD' }]}>
                  <Text style={styles.alertIcon}>📢</Text>
                </View>
              </View>
              <View style={styles.alertContent}>
                <View style={styles.alertTop}>
                  <View style={[styles.alertBadge, { backgroundColor: '#3B82F6' }]}>
                    <Text style={styles.alertBadgeText}>INFO</Text>
                  </View>
                  <Text style={styles.alertTime}>3 hours ago</Text>
                </View>
                <Text style={styles.alertTitle}>Government Advisory</Text>
                <Text style={styles.alertMessage}>
                  Smog alert issued for your locality - Expected to last 48 hours
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Recent Alerts History */}
        <Animated.View style={[styles.historyCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>📜</Text>
              </View>
              <Text style={styles.sectionTitle}>Recent History</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>View All</Text>
              <Text style={styles.viewAllArrow}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.historyList}>
            <TouchableOpacity style={styles.historyItem} activeOpacity={0.7}>
              <View style={[styles.historyDot, { backgroundColor: '#3B82F6' }]} />
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>Government Advisory</Text>
                <Text style={styles.historyMessage}>Smog alert issued - 48 hrs</Text>
              </View>
              <Text style={styles.historyDate}>Oct 7</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem} activeOpacity={0.7}>
              <View style={[styles.historyDot, { backgroundColor: '#FB923C' }]} />
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>Air Quality Alert</Text>
                <Text style={styles.historyMessage}>Moderate AQI detected (85)</Text>
              </View>
              <Text style={styles.historyDate}>Oct 6</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem} activeOpacity={0.7}>
              <View style={[styles.historyDot, { backgroundColor: '#22C55E' }]} />
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>Air Quality Improved</Text>
                <Text style={styles.historyMessage}>Good air quality in your area</Text>
              </View>
              <Text style={styles.historyDate}>Oct 5</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Alert Settings */}
        <Animated.View style={[styles.settingsCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>⚙️</Text>
              </View>
              <Text style={styles.sectionTitle}>Alert Preferences</Text>
            </View>
          </View>

          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconWrapper, { backgroundColor: '#FFF7ED' }]}>
                  <Text style={styles.settingIcon}>🌫️</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Air Quality Alerts</Text>
                  <Text style={styles.settingDesc}>Notify when AQI exceeds safe levels</Text>
                </View>
              </View>
              <Switch
                value={airQualityAlerts}
                onValueChange={setAirQualityAlerts}
                trackColor={{false: '#E2E8F0', true: '#22C55E'}}
                thumbColor={airQualityAlerts ? '#FFFFFF' : '#F1F5F9'}
                ios_backgroundColor="#E2E8F0"
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconWrapper, { backgroundColor: '#FEE2E2' }]}>
                  <Text style={styles.settingIcon}>❤️</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Health Alerts</Text>
                  <Text style={styles.settingDesc}>Symptom patterns & health reminders</Text>
                </View>
              </View>
              <Switch
                value={healthAlerts}
                onValueChange={setHealthAlerts}
                trackColor={{false: '#E2E8F0', true: '#22C55E'}}
                thumbColor={healthAlerts ? '#FFFFFF' : '#F1F5F9'}
                ios_backgroundColor="#E2E8F0"
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconWrapper, { backgroundColor: '#DBEAFE' }]}>
                  <Text style={styles.settingIcon}>📢</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Government Alerts</Text>
                  <Text style={styles.settingDesc}>Official warnings & advisories</Text>
                </View>
              </View>
              <Switch
                value={governmentAlerts}
                onValueChange={setGovernmentAlerts}
                trackColor={{false: '#E2E8F0', true: '#22C55E'}}
                thumbColor={governmentAlerts ? '#FFFFFF' : '#F1F5F9'}
                ios_backgroundColor="#E2E8F0"
              />
            </View>
          </View>
        </Animated.View>

        {/* Alert Sensitivity */}
        <Animated.View style={[styles.sensitivityCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>�️</Text>
              </View>
              <Text style={styles.sectionTitle}>Alert Sensitivity</Text>
            </View>
          </View>
          
          <View style={styles.sensitivityOptions}>
            <TouchableOpacity 
              style={[styles.sensitivityButton, sensitivity === 'high' && styles.sensitivityButtonActive]}
              activeOpacity={0.7}
              onPress={() => setSensitivity('high')}
            >
              <Text style={[styles.sensitivityEmoji, sensitivity === 'high' && styles.sensitivityEmojiActive]}>🔴</Text>
              <Text style={[styles.sensitivityText, sensitivity === 'high' && styles.sensitivityTextActive]}>High</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.sensitivityButton, sensitivity === 'medium' && styles.sensitivityButtonActive]}
              activeOpacity={0.7}
              onPress={() => setSensitivity('medium')}
            >
              <Text style={[styles.sensitivityEmoji, sensitivity === 'medium' && styles.sensitivityEmojiActive]}>🟡</Text>
              <Text style={[styles.sensitivityText, sensitivity === 'medium' && styles.sensitivityTextActive]}>Medium</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.sensitivityButton, sensitivity === 'low' && styles.sensitivityButtonActive]}
              activeOpacity={0.7}
              onPress={() => setSensitivity('low')}
            >
              <Text style={[styles.sensitivityEmoji, sensitivity === 'low' && styles.sensitivityEmojiActive]}>🟢</Text>
              <Text style={[styles.sensitivityText, sensitivity === 'low' && styles.sensitivityTextActive]}>Low</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.sensitivityInfo}>
            <View style={styles.sensitivityInfoIcon}>
              <Text style={styles.sensitivityInfoEmoji}>ℹ️</Text>
            </View>
            <Text style={styles.sensitivityDescription}>
              {sensitivity === 'high' && "You'll receive alerts for moderate air quality and minor health changes."}
              {sensitivity === 'medium' && "You'll receive alerts for unhealthy air quality and significant health changes."}
              {sensitivity === 'low' && "You'll only receive alerts for hazardous conditions and critical health issues."}
            </Text>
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
    backgroundColor: '#EF4444',
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: Math.max(width * 0.05, 20),
    paddingHorizontal: Math.max(width * 0.045, 18),
    borderBottomLeftRadius: Math.max(width * 0.07, 28),
    borderBottomRightRadius: Math.max(width * 0.07, 28),
    shadowColor: '#EF4444',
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
    letterSpacing: 0.5,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  notificationBadge: {
    width: Math.max(width * 0.065, 26),
    height: Math.max(width * 0.065, 26),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.0325, 13),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  badgeNumber: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '900',
    color: '#EF4444',
  },
  badgeText: {
    fontSize: Math.max(width * 0.035, 14),
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  settingsButton: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  settingsIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Math.max(width * 0.04, 16),
    paddingBottom: Math.max(width * 0.05, 20),
  },
  // Summary Cards
  summaryContainer: {
    flexDirection: 'row',
    gap: Math.max(width * 0.025, 10),
    paddingHorizontal: '2%',
    marginBottom: Math.max(width * 0.04, 16),
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: Math.max(width * 0.03, 12),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderLeftWidth: 4,
    alignItems: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryIconWrapper: {
    width: Math.max(width * 0.12, 48),
    height: Math.max(width * 0.12, 48),
    backgroundColor: '#F8FAFC',
    borderRadius: Math.max(width * 0.06, 24),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Math.max(width * 0.02, 8),
  },
  summaryIcon: {
    fontSize: Math.max(width * 0.06, 24),
  },
  summaryContent: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: Math.max(width * 0.055, 22),
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  summaryLabel: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.3,
    marginTop: Math.max(width * 0.005, 2),
  },
  // Active Alerts Section
  alertsCard: {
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
  viewAllButton: {
    paddingVertical: Math.max(width * 0.015, 6),
    paddingHorizontal: Math.max(width * 0.03, 12),
    backgroundColor: '#F1F5F9',
    borderRadius: Math.max(width * 0.02, 8),
  },
  viewAllText: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '700',
    color: '#3B82F6',
  },
  alertItem: {
    backgroundColor: '#FAFAFA',
    borderRadius: Math.max(width * 0.04, 16),
    padding: Math.max(width * 0.035, 14),
    marginBottom: Math.max(width * 0.03, 12),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  alertItemLast: {
    marginBottom: 0,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Math.max(width * 0.025, 10),
    gap: Math.max(width * 0.025, 10),
  },
  alertIconWrapper: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertIconWrapperCritical: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  alertIconWrapperWarning: {
    backgroundColor: 'rgba(251, 146, 60, 0.15)',
  },
  alertIconWrapperInfo: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  alertIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  alertContent: {
    flex: 1,
  },
  alertTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.02, 8),
    marginBottom: Math.max(width * 0.015, 6),
    flexWrap: 'wrap',
  },
  alertBadge: {
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.012, 5),
    borderRadius: Math.max(width * 0.02, 8),
  },
  alertBadgeCritical: {
    backgroundColor: '#EF4444',
  },
  alertBadgeWarning: {
    backgroundColor: '#FB923C',
  },
  alertBadgeInfo: {
    backgroundColor: '#3B82F6',
  },
  alertBadgeText: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  alertTime: {
    fontSize: Math.max(width * 0.03, 12),
    color: '#94A3B8',
    fontWeight: '600',
  },
  alertTitle: {
    fontSize: Math.max(width * 0.04, 16),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: Math.max(width * 0.015, 6),
    letterSpacing: 0.2,
  },
  alertMessage: {
    fontSize: Math.max(width * 0.035, 14),
    color: '#475569',
    lineHeight: Math.max(width * 0.05, 20),
    marginBottom: Math.max(width * 0.025, 10),
  },
  alertAction: {
    backgroundColor: '#F8FAFC',
    borderRadius: Math.max(width * 0.025, 10),
    padding: Math.max(width * 0.025, 10),
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  alertActionText: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#475569',
    fontWeight: '600',
  },
  
  // Recent History Section
  historyCard: {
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
  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Math.max(width * 0.03, 12),
    paddingBottom: Math.max(width * 0.03, 12),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  historyItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  historyDot: {
    width: Math.max(width * 0.025, 10),
    height: Math.max(width * 0.025, 10),
    borderRadius: Math.max(width * 0.0125, 5),
    marginTop: Math.max(width * 0.015, 6),
    marginRight: Math.max(width * 0.025, 10),
  },
  historyContent: {
    flex: 1,
  },
  historyDate: {
    fontSize: Math.max(width * 0.03, 12),
    fontWeight: '700',
    color: '#64748B',
    marginBottom: Math.max(width * 0.01, 4),
  },
  historyText: {
    fontSize: Math.max(width * 0.035, 14),
    color: '#0F172A',
    fontWeight: '600',
  },
  
  // Settings Section
  settingsCard: {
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
  settingText: {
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
  
  // Sensitivity Selector Section
  sensitivityCard: {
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
  sensitivityOptions: {
    flexDirection: 'row',
    gap: Math.max(width * 0.02, 8),
    marginBottom: Math.max(width * 0.03, 12),
  },
  sensitivityButton: {
    flex: 1,
    paddingVertical: Math.max(width * 0.03, 12),
    paddingHorizontal: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.03, 12),
    borderWidth: 2,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  selectedSensitivity: {
    backgroundColor: '#FFFFFF',
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sensitivityText: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '600',
    color: '#64748B',
  },
  selectedSensitivityText: {
    color: '#3B82F6',
    fontWeight: '800',
  },
  sensitivityDescription: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#64748B',
    lineHeight: Math.max(width * 0.048, 19),
    fontWeight: '500',
    marginBottom: Math.max(width * 0.025, 10),
  },
  sensitivityInfo: {
    backgroundColor: '#F8FAFC',
    borderRadius: Math.max(width * 0.025, 10),
    padding: Math.max(width * 0.03, 12),
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Math.max(width * 0.02, 8),
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  sensitivityInfoIcon: {
    fontSize: Math.max(width * 0.045, 18),
    marginTop: Math.max(width * 0.005, 2),
  },
  sensitivityInfoText: {
    flex: 1,
    fontSize: Math.max(width * 0.032, 13),
    color: '#475569',
    lineHeight: Math.max(width * 0.048, 19),
    fontWeight: '500',
  },
  
  // Footer Spacing
  footerSpacing: {
    height: Math.max(width * 0.25, 100),
  },
});

export default AlertsScreen;