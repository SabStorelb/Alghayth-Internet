import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import Button from '../components/Button';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
  SHADOWS,
} from '../constants/theme';

interface PackageDetailsScreenProps {
  route: any;
  navigation: any;
}

interface PackageInfo {
  id: string;
  name: string;
  price: string;
  speed: string;
  type: 'home' | 'business';
  features: string[];
  color1: string;
  color2: string;
}

const PackageDetailsScreen: React.FC<PackageDetailsScreenProps> = ({ route, navigation }) => {
  const { packageData } = route.params;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [region, setRegion] = useState('');
  const [notes, setNotes] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleSubscribe = () => {
    if (!fullName || !phone || !address || !region) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    // هنا يمكن إرسال البيانات للسيرفر
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Package Info */}
        <LinearGradient
          colors={[packageData.color1, packageData.color2]}
          style={styles.header}
        >
          <SafeAreaView>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-forward" size={24} color={COLORS.white} />
            </TouchableOpacity>

            <View style={styles.packageInfo}>
              <Ionicons 
                name={packageData.type === 'home' ? 'home' : 'business'} 
                size={60} 
                color={COLORS.white} 
              />
              <Text style={styles.packagePrice}>{packageData.price}</Text>
              <Text style={styles.packageSpeed}>{packageData.speed}</Text>
              <Text style={styles.packageName}>{packageData.name}</Text>
            </View>
          </SafeAreaView>
        </LinearGradient>

        <View style={styles.content}>
          {/* Features Section */}
          <Card style={styles.card}>
            <Text style={styles.sectionTitle}>مميزات الباقة</Text>
            {packageData.features.map((feature: string, index: number) => (
              <View key={index} style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </Card>

          {/* Subscription Form */}
          <Card style={styles.card}>
            <Text style={styles.sectionTitle}>معلومات الاشتراك</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>الاسم الكامل *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color={COLORS.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="أدخل اسمك الكامل"
                  placeholderTextColor={COLORS.text.secondary}
                  value={fullName}
                  onChangeText={setFullName}
                  textAlign="right"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>رقم الهاتف *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="call-outline" size={20} color={COLORS.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="70 XXX XXX"
                  placeholderTextColor={COLORS.text.secondary}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  textAlign="right"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>المنطقة *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="location-outline" size={20} color={COLORS.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="عكار"
                  placeholderTextColor={COLORS.text.secondary}
                  value={region}
                  onChangeText={setRegion}
                  textAlign="right"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>العنوان التفصيلي *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="home-outline" size={20} color={COLORS.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="الشارع، البناية، الطابق"
                  placeholderTextColor={COLORS.text.secondary}
                  value={address}
                  onChangeText={setAddress}
                  textAlign="right"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>ملاحظات إضافية</Text>
              <View style={[styles.inputContainer, styles.textArea]}>
                <TextInput
                  style={[styles.input, styles.textAreaInput]}
                  placeholder="أي ملاحظات أو متطلبات خاصة"
                  placeholderTextColor={COLORS.text.secondary}
                  value={notes}
                  onChangeText={setNotes}
                  multiline
                  numberOfLines={4}
                  textAlign="right"
                  textAlignVertical="top"
                />
              </View>
            </View>
          </Card>

          {/* Price Summary */}
          <Card style={styles.card}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryValue}>{packageData.price}</Text>
              <Text style={styles.summaryLabel}>السعر الشهري</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryValue, styles.totalValue]}>{packageData.price}</Text>
              <Text style={styles.summaryLabel}>المجموع</Text>
            </View>
          </Card>

          {/* Subscribe Button */}
          <Button
            title="تأكيد الاشتراك"
            onPress={handleSubscribe}
            style={styles.subscribeButton}
          />

          {/* Contact Support */}
          <TouchableOpacity style={styles.supportButton}>
            <Ionicons name="help-circle-outline" size={20} color={COLORS.primary} />
            <Text style={styles.supportText}>هل تحتاج مساعدة؟ تواصل معنا</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={80} color={COLORS.success} />
            </View>
            <Text style={styles.modalTitle}>تم إرسال طلبك بنجاح!</Text>
            <Text style={styles.modalMessage}>
              سنتواصل معك قريباً لتأكيد الاشتراك وتحديد موعد التركيب
            </Text>
            <Button
              title="حسناً"
              onPress={closeModal}
              style={styles.modalButton}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  packageInfo: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  packagePrice: {
    fontSize: 48,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.white,
    marginTop: SPACING.md,
  },
  packageSpeed: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.white,
    marginTop: SPACING.xs,
  },
  packageName: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    marginTop: SPACING.xs,
    opacity: 0.9,
  },
  content: {
    padding: SPACING.lg,
  },
  card: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  featureItem: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  featureText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    marginRight: SPACING.sm,
    flex: 1,
    textAlign: 'right',
  },
  inputGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    marginRight: SPACING.sm,
    textAlign: 'right',
  },
  textArea: {
    alignItems: 'flex-start',
    minHeight: 100,
  },
  textAreaInput: {
    height: 80,
  },
  summaryRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
  },
  summaryValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
  },
  totalValue: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  subscribeButton: {
    marginTop: SPACING.md,
  },
  supportButton: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    marginTop: SPACING.sm,
  },
  supportText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginRight: SPACING.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  successIcon: {
    marginBottom: SPACING.lg,
  },
  modalTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 24,
  },
  modalButton: {
    width: '100%',
  },
});

export default PackageDetailsScreen;
