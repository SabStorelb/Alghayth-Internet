import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Modal,
} from 'react-native';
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
  SHADOWS,
} from '../constants/theme';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const subscription = useSelector((state: RootState) => state.subscription.current);

  const [isEditing, setIsEditing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editField, setEditField] = useState('');
  const [editValue, setEditValue] = useState('');
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // بيانات المستخدم الافتراضية
  const [profileData, setProfileData] = useState({
    name: 'أحمد كبوت',
    email: 'ahmad@example.com',
    phone: '70 351 344',
    address: 'عكار، لبنان',
    region: 'عكار',
    accountNumber: 'AG-2024-001234',
    memberSince: 'يناير 2024',
  });

  const openEditModal = (field: string, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue);
    setModalVisible(true);
  };

  const saveEdit = () => {
    setProfileData({
      ...profileData,
      [editField]: editValue,
    });
    setModalVisible(false);
    setEditValue('');
    setEditField('');
  };

  const handleSaveProfile = () => {
    // هنا يمكن إرسال البيانات للسيرفر
    setIsEditing(false);
    // عرض رسالة نجاح
    alert('تم حفظ التغييرات بنجاح');
  };

  const getFieldLabel = (field: string) => {
    const labels: { [key: string]: string } = {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      address: 'العنوان',
      region: 'المنطقة',
    };
    return labels[field] || field;
  };

  const handleChangePassword = () => {
    // التحقق من أن جميع الحقول ممتلئة
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      alert('الرجاء ملء جميع الحقول');
      return;
    }

    // التحقق من تطابق كلمة المرور الجديدة
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('كلمة المرور الجديدة وتأكيدها غير متطابقين');
      return;
    }

    // التحقق من طول كلمة المرور
    if (passwordData.newPassword.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    // هنا يتم إرسال الطلب للسيرفر
    alert('تم تغيير كلمة المرور بنجاح');
    setPasswordModalVisible(false);
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-forward" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>الملف الشخصي</Text>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => {
              if (isEditing) {
                handleSaveProfile();
              } else {
                setIsEditing(true);
              }
            }}
          >
            <Ionicons 
              name={isEditing ? "checkmark" : "create"} 
              size={24} 
              color={COLORS.primary} 
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Personal Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>المعلومات الشخصية</Text>
            
            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="person-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>الاسم الكامل</Text>
                    <Text style={styles.infoValue}>{profileData.name}</Text>
                  </View>
                </View>
                {isEditing && (
                  <TouchableOpacity onPress={() => openEditModal('name', profileData.name)}>
                    <Ionicons name="chevron-back" size={20} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                )}
              </View>
            </Card>

            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>البريد الإلكتروني</Text>
                    <Text style={styles.infoValue}>{profileData.email}</Text>
                  </View>
                </View>
                {isEditing && (
                  <TouchableOpacity onPress={() => openEditModal('email', profileData.email)}>
                    <Ionicons name="chevron-back" size={20} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                )}
              </View>
            </Card>

            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="call-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>رقم الهاتف</Text>
                    <Text style={styles.infoValue}>{profileData.phone}</Text>
                  </View>
                </View>
                {isEditing && (
                  <TouchableOpacity onPress={() => openEditModal('phone', profileData.phone)}>
                    <Ionicons name="chevron-back" size={20} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                )}
              </View>
            </Card>

            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="location-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>المنطقة</Text>
                    <Text style={styles.infoValue}>{profileData.region}</Text>
                  </View>
                </View>
                {isEditing && (
                  <TouchableOpacity onPress={() => openEditModal('region', profileData.region)}>
                    <Ionicons name="chevron-back" size={20} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                )}
              </View>
            </Card>

            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="home-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>العنوان</Text>
                    <Text style={styles.infoValue}>{profileData.address}</Text>
                  </View>
                </View>
                {isEditing && (
                  <TouchableOpacity onPress={() => openEditModal('address', profileData.address)}>
                    <Ionicons name="chevron-back" size={20} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                )}
              </View>
            </Card>
          </View>

          {/* Account Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>معلومات الحساب</Text>
            
            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="card-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>رقم الحساب</Text>
                    <Text style={styles.infoValue}>{profileData.accountNumber}</Text>
                  </View>
                </View>
              </View>
            </Card>

            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoRowRight}>
                  <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>عضو منذ</Text>
                    <Text style={styles.infoValue}>{profileData.memberSince}</Text>
                  </View>
                </View>
              </View>
            </Card>

            {subscription && (
              <Card style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <View style={styles.infoRowRight}>
                    <Ionicons name="wifi" size={20} color={COLORS.primary} />
                    <View style={styles.infoTextContainer}>
                      <Text style={styles.infoLabel}>الباقة الحالية</Text>
                      <Text style={styles.infoValue}>{subscription.packageName}</Text>
                    </View>
                  </View>
                </View>
              </Card>
            )}
          </View>

          {/* Security Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>الأمان</Text>
            
            <Card style={styles.infoCard}>
              <TouchableOpacity 
                style={styles.infoRow}
                onPress={() => setPasswordModalVisible(true)}
              >
                <View style={styles.infoRowRight}>
                  <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} />
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>تغيير كلمة المرور</Text>
                  </View>
                </View>
                <Ionicons name="chevron-back" size={20} color={COLORS.text.secondary} />
              </TouchableOpacity>
            </Card>
          </View>
        </View>
      </ScrollView>

      {/* Edit Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>تعديل {getFieldLabel(editField)}</Text>
            <TextInput
              style={styles.modalInput}
              value={editValue}
              onChangeText={setEditValue}
              placeholder={getFieldLabel(editField)}
              placeholderTextColor={COLORS.text.secondary}
              textAlign="right"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>إلغاء</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={saveEdit}
              >
                <Text style={styles.saveButtonText}>حفظ</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        visible={passwordModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setPasswordModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>تغيير كلمة المرور</Text>
            
            <TextInput
              style={styles.modalInput}
              value={passwordData.currentPassword}
              onChangeText={(text) => setPasswordData({...passwordData, currentPassword: text})}
              placeholder="كلمة المرور الحالية"
              placeholderTextColor={COLORS.text.secondary}
              secureTextEntry
              textAlign="right"
            />
            
            <TextInput
              style={styles.modalInput}
              value={passwordData.newPassword}
              onChangeText={(text) => setPasswordData({...passwordData, newPassword: text})}
              placeholder="كلمة المرور الجديدة"
              placeholderTextColor={COLORS.text.secondary}
              secureTextEntry
              textAlign="right"
            />
            
            <TextInput
              style={styles.modalInput}
              value={passwordData.confirmPassword}
              onChangeText={(text) => setPasswordData({...passwordData, confirmPassword: text})}
              placeholder="تأكيد كلمة المرور الجديدة"
              placeholderTextColor={COLORS.text.secondary}
              secureTextEntry
              textAlign="right"
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setPasswordModalVisible(false);
                  setPasswordData({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                  });
                }}
              >
                <Text style={styles.cancelButtonText}>إلغاء</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleChangePassword}
              >
                <Text style={styles.saveButtonText}>تغيير</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  backButton: {
    padding: SPACING.sm,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
  },
  editButton: {
    padding: SPACING.sm,
  },
  content: {
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  infoCard: {
    marginBottom: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoRowRight: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  infoTextContainer: {
    marginRight: SPACING.md,
    flex: 1,
  },
  infoLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  infoValue: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.text.primary,
    textAlign: 'right',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.lg,
    textAlign: 'right',
  },
  modalInput: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    marginBottom: SPACING.lg,
    textAlign: 'right',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalButtons: {
    flexDirection: 'row-reverse',
    gap: SPACING.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
  },
  saveButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.white,
  },
});

export default ProfileScreen;
