import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Card from '../components/Card';
import Button from '../components/Button';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
} from '../constants/theme';

// Mock rewards data
const mockRewards = [
  {
    id: '1',
    title: 'ترقية راوتر مجانية',
    description: 'احصل على ترقية مجانية لراوتر WiFi',
    pointsRequired: 1500,
    icon: 'wifi',
  },
  {
    id: '2',
    title: 'شهر مجاني من الخدمة',
    description: 'احصل على شهر واحد من خدمة الإنترنت مجاناً',
    pointsRequired: 1000,
    icon: 'calendar',
  },
  {
    id: '3',
    title: 'خصم 20$',
    description: 'احصل على خصم 20$ على فاتورتك القادمة',
    pointsRequired: 500,
    icon: 'pricetag',
  },
  {
    id: '4',
    title: 'تعزيز السرعة',
    description: 'ترقية مجانية للسرعة لمدة 3 أشهر',
    pointsRequired: 750,
    icon: 'flash',
  },
];

const LoyaltyScreen: React.FC = () => {
  const { t } = useTranslation();
  const points = useSelector((state: RootState) => state.loyalty.points);

  const handleRedeem = (pointsRequired: number) => {
    if (points >= pointsRequired) {
      // TODO: Implement redeem logic
      console.log('Redeeming reward...');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Points Card */}
        <LinearGradient
          colors={['#1E3A5F', '#2B5A7E', '#3D8B8F', '#4CAF8C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.pointsCard}
        >
          <View style={styles.pointsContent}>
            <Ionicons name="star" size={60} color={COLORS.white} />
            <Text style={styles.pointsLabel}>نقاطك</Text>
            <Text style={styles.pointsValue}>{points}</Text>
            <Text style={styles.pointsSubtitle}>اكسب نقاط مع كل عملية شراء أو تجديد</Text>
          </View>
        </LinearGradient>

        {/* How to Earn Points Section */}
        <View style={styles.earnSection}>
          <Text style={styles.sectionTitle}>كيف تكسب النقاط؟</Text>
          
          <Card style={styles.earnCard}>
            <View style={styles.earnItem}>
              <View style={styles.earnIconContainer}>
                <Ionicons name="calendar-outline" size={28} color="#2B5A7E" />
              </View>
              <View style={styles.earnInfo}>
                <Text style={styles.earnTitle}>دفع الفاتورة الشهرية</Text>
                <Text style={styles.earnDescription}>احصل على 5 نقاط عن كل دولار تدفعه{'\n'}مثال: فاتورة 30$ = 150 نقطة</Text>
                <View style={styles.earnPoints}>
                  <Ionicons name="star" size={14} color={COLORS.accent} />
                  <Text style={styles.earnPointsText}>5 نقاط لكل $1</Text>
                </View>
              </View>
            </View>
          </Card>

          <Card style={styles.earnCard}>
            <View style={styles.earnItem}>
              <View style={styles.earnIconContainer}>
                <Ionicons name="people-outline" size={28} color="#2B5A7E" />
              </View>
              <View style={styles.earnInfo}>
                <Text style={styles.earnTitle}>دعوة صديق</Text>
                <Text style={styles.earnDescription}>ادعُ صديقاً للاشتراك واحصل على نقاط إضافية</Text>
                <View style={styles.earnPoints}>
                  <Ionicons name="star" size={14} color={COLORS.accent} />
                  <Text style={styles.earnPointsText}>100 نقطة لكل صديق</Text>
                </View>
              </View>
            </View>
          </Card>

          <Card style={styles.earnCard}>
            <View style={styles.earnItem}>
              <View style={styles.earnIconContainer}>
                <Ionicons name="arrow-up-circle-outline" size={28} color="#2B5A7E" />
              </View>
              <View style={styles.earnInfo}>
                <Text style={styles.earnTitle}>ترقية الباقة</Text>
                <Text style={styles.earnDescription}>انتقل إلى باقة أعلى واحصل على مكافأة</Text>
                <View style={styles.earnPoints}>
                  <Ionicons name="star" size={14} color={COLORS.accent} />
                  <Text style={styles.earnPointsText}>100 نقطة للترقية</Text>
                </View>
              </View>
            </View>
          </Card>

          <Card style={styles.earnCard}>
            <View style={styles.earnItem}>
              <View style={styles.earnIconContainer}>
                <Ionicons name="time-outline" size={28} color="#2B5A7E" />
              </View>
              <View style={styles.earnInfo}>
                <Text style={styles.earnTitle}>الدفع في الوقت المحدد</Text>
                <Text style={styles.earnDescription}>ادفع فاتورتك قبل الموعد واحصل على نقاط إضافية</Text>
                <View style={styles.earnPoints}>
                  <Ionicons name="star" size={14} color={COLORS.accent} />
                  <Text style={styles.earnPointsText}>50 نقطة شهرياً</Text>
                </View>
              </View>
            </View>
          </Card>
        </View>

        {/* Rewards Section */}
        <View style={styles.rewardsSection}>
          <Text style={styles.sectionTitle}>المكافآت المتاحة</Text>
          {mockRewards.map((reward) => {
            const canRedeem = points >= reward.pointsRequired;
            return (
              <Card key={reward.id} style={styles.rewardCard}>
                <View style={styles.rewardHeader}>
                  <View
                    style={[
                      styles.rewardIconContainer,
                      {
                        backgroundColor: canRedeem
                          ? COLORS.primary + '20'
                          : COLORS.text.secondary + '20',
                      },
                    ]}
                  >
                    <Ionicons
                      name={reward.icon as any}
                      size={32}
                      color={canRedeem ? COLORS.primary : COLORS.text.secondary}
                    />
                  </View>
                  <View style={styles.rewardInfo}>
                    <Text style={styles.rewardTitle}>{reward.title}</Text>
                    <Text style={styles.rewardDescription}>
                      {reward.description}
                    </Text>
                    <View style={styles.pointsRequired}>
                      <Ionicons
                        name="star"
                        size={16}
                        color={COLORS.accent}
                      />
                      <Text style={styles.pointsRequiredText}>
                        {reward.pointsRequired} نقاط
                      </Text>
                    </View>
                  </View>
                </View>
                <Button
                  title="استبدال المكافأة"
                  size="small"
                  disabled={!canRedeem}
                  onPress={() => handleRedeem(reward.pointsRequired)}
                  style={styles.redeemButton}
                />
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pointsCard: {
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  pointsContent: {
    alignItems: 'center',
  },
  pointsLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    opacity: 0.9,
    marginTop: SPACING.md,
  },
  pointsValue: {
    fontSize: 64,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.white,
    marginVertical: SPACING.sm,
  },
  pointsSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.white,
    opacity: 0.8,
    textAlign: 'center',
    paddingHorizontal: SPACING.xl,
  },
  earnSection: {
    padding: SPACING.lg,
    paddingTop: 0,
  },
  earnCard: {
    marginBottom: SPACING.md,
  },
  earnItem: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  earnIconContainer: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: '#D4E8ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  earnInfo: {
    flex: 1,
  },
  earnTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  earnDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
    lineHeight: 20,
  },
  earnPoints: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.accent + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    alignSelf: 'flex-end',
  },
  earnPointsText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.accent,
    fontWeight: FONT_WEIGHTS.semibold,
    marginRight: 4,
  },
  rewardsSection: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  rewardCard: {
    marginBottom: SPACING.md,
  },
  rewardHeader: {
    flexDirection: 'row-reverse',
    marginBottom: SPACING.md,
  },
  rewardIconContainer: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  rewardDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
    textAlign: 'right',
  },
  pointsRequired: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  pointsRequiredText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.accent,
    fontWeight: FONT_WEIGHTS.medium,
    marginRight: SPACING.xs,
  },
  redeemButton: {
    alignSelf: 'flex-end',
  },
});

export default LoyaltyScreen;
