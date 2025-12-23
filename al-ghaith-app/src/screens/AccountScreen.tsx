import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Modal,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Card from '../components/Card';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
} from '../constants/theme';

interface AccountScreenProps {
  navigation: any;
}

const AccountScreen: React.FC<AccountScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [modalVisible, setModalVisible] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState('');
  const [modalMessage, setModalMessage] = React.useState('');
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const showAlert = (title: string, message: string) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalVisible(true);
  };

  const menuItems = [
    {
      id: 1,
      icon: 'person',
      title: t('account.profile'),
      screen: 'Profile',
      showArrow: true,
    },
    {
      id: 3,
      icon: 'globe',
      title: t('account.language'),
      subtitle: i18n.language === 'en' ? 'English' : 'العربية',
      onPress: () => toggleLanguage(),
      showArrow: true,
    },
    {
      id: 4,
      icon: 'notifications',
      title: t('account.notifications'),
      onPress: () => {
        setNotificationsEnabled(!notificationsEnabled);
        showAlert(
          'الإشعارات',
          notificationsEnabled 
            ? 'تم إيقاف الإشعارات' 
            : 'تم تفعيل الإشعارات'
        );
      },
      component: (
        <Switch
          value={notificationsEnabled}
          onValueChange={(value) => {
            setNotificationsEnabled(value);
            showAlert(
              'الإشعارات',
              value 
                ? 'تم تفعيل الإشعارات' 
                : 'تم إيقاف الإشعارات'
            );
          }}
          trackColor={{ false: COLORS.border, true: COLORS.primary }}
          thumbColor={COLORS.white}
        />
      ),
    },
    {
      id: 5,
      icon: 'help-circle',
      title: t('account.help'),
      screen: 'Support',
      showArrow: true,
    },
    {
      id: 6,
      icon: 'information-circle',
      title: t('account.about'),
      onPress: () => showAlert('عن التطبيق', 'تطبيق إنترنت الغيث - النسخة 1.0.0\n\nهذه الميزة ستكون متاحة قريباً'),
      showArrow: true,
    },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle" size={80} color={COLORS.primary} />
          </View>
          {isAuthenticated ? (
            <>
              <Text style={styles.userName}>Ahmad Kabbout</Text>
              <Text style={styles.userEmail}>ahmad@example.com</Text>
            </>
          ) : (
            <TouchableOpacity
              style={styles.signInPrompt}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.signInText}>{t('common.signIn')}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <Card key={item.id} style={styles.menuItem}>
              <TouchableOpacity
                style={styles.menuItemContent}
                onPress={() => {
                  if (item.onPress) {
                    item.onPress();
                  } else if (item.screen) {
                    navigation.navigate(item.screen);
                  }
                }}
                disabled={!item.screen && !item.onPress && !item.component}
                activeOpacity={item.component ? 1 : 0.7}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.iconContainer}>
                    <Ionicons
                      name={item.icon as any}
                      size={24}
                      color={COLORS.primary}
                    />
                  </View>
                  <View>
                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                    {item.subtitle && (
                      <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                    )}
                  </View>
                </View>
                {item.component ? (
                  <View pointerEvents="auto">
                    {item.component}
                  </View>
                ) : item.showArrow ? (
                  <Ionicons
                    name="chevron-back"
                    size={20}
                    color={COLORS.text.secondary}
                  />
                ) : null}
              </TouchableOpacity>
            </Card>
          ))}
        </View>

        {/* Sign Out Button */}
        {isAuthenticated && (
          <TouchableOpacity style={styles.signOutButton}>
            <Ionicons name="log-out" size={20} color={COLORS.error} />
            <Text style={styles.signOutText}>{t('common.signOut')}</Text>
          </TouchableOpacity>
        )}

        {/* App Version */}
        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>

      {/* Custom Alert Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{modalTitle}</Text>
            <Text style={styles.modalMessage}>{modalMessage}</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>حسناً</Text>
            </TouchableOpacity>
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
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.white,
    marginBottom: SPACING.md,
  },
  avatarContainer: {
    marginBottom: SPACING.md,
  },
  userName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
  },
  signInPrompt: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.md,
  },
  signInText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.white,
  },
  menuSection: {
    padding: SPACING.lg,
  },
  menuItem: {
    marginBottom: SPACING.sm,
  },
  menuItemContent: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemLeft: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  menuItemTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.text.primary,
    textAlign: 'right',
  },
  menuItemSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginTop: SPACING.xs,
    textAlign: 'right',
  },
  signOutButton: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.error + '10',
  },
  signOutText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.error,
    marginRight: SPACING.sm,
  },
  version: {
    textAlign: 'center',
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginBottom: SPACING.xl,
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
    alignItems: 'flex-end',
  },
  modalTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    textAlign: 'right',
    width: '100%',
  },
  modalMessage: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    marginBottom: SPACING.xl,
    textAlign: 'right',
    lineHeight: 24,
    width: '100%',
  },
  modalButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    minWidth: 100,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.white,
  },
});

export default AccountScreen;
