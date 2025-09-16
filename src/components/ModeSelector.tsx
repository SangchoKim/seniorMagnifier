import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { ModeSelectorProps } from '../types';
import { presetModes } from '../types/modes';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';

const { width } = Dimensions.get('window');

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onModeChange,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleModeSelect = (mode: typeof currentMode) => {
    onModeChange(mode);
    setIsModalVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setIsModalVisible(true)}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonIcon}>{currentMode.icon}</Text>
        <Text style={styles.buttonText}>모드</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          {/* 헤더 */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>사용 모드 선택</Text>
            <TouchableOpacity
              onPress={() => setIsModalVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* 모드 선택 그리드 */}
            <View style={styles.modesGrid}>
              {presetModes.map((mode) => (
                <TouchableOpacity
                  key={mode.id}
                  onPress={() => handleModeSelect(mode)}
                  style={[
                    styles.modeCard,
                    currentMode.id === mode.id && styles.activeModeCard
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modeIcon}>{mode.icon}</Text>
                  <Text style={[
                    styles.modeName,
                    currentMode.id === mode.id && styles.activeModeName
                  ]}>
                    {mode.name}
                  </Text>
                  <Text style={[
                    styles.modeDescription,
                    currentMode.id === mode.id && styles.activeModeDescription
                  ]}>
                    {mode.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* 현재 모드 설정 표시 */}
            <View style={styles.currentModeInfo}>
              <Text style={styles.currentModeTitle}>
                현재 모드: {currentMode.name}
              </Text>
              <View style={styles.settingsGrid}>
                <View style={styles.settingItem}>
                  <Text style={styles.settingLabel}>줌</Text>
                  <Text style={styles.settingValue}>{currentMode.settings.zoom}배</Text>
                </View>
                <View style={styles.settingItem}>
                  <Text style={styles.settingLabel}>밝기</Text>
                  <Text style={styles.settingValue}>{currentMode.settings.brightness}%</Text>
                </View>
                <View style={styles.settingItem}>
                  <Text style={styles.settingLabel}>대비</Text>
                  <Text style={styles.settingValue}>{currentMode.settings.contrast}%</Text>
                </View>
                <View style={styles.settingItem}>
                  <Text style={styles.settingLabel}>가이드</Text>
                  <Text style={styles.settingValue}>
                    {currentMode.settings.showGuides ? '표시' : '숨김'}
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 80,
    height: 56,
    backgroundColor: Colors.background.whiteTransparent,
    borderWidth: 1,
    borderColor: Colors.border.white,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    fontSize: Typography.sizes['2xl'],
    marginBottom: 2,
  },
  buttonText: {
    color: Colors.text.white,
    fontSize: Typography.sizes.xs,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.primary.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.gray,
  },
  modalTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary.black,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: Typography.sizes.lg,
    color: Colors.primary.gray,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 16,
  },
  modeCard: {
    width: (width - 64) / 2,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    borderWidth: 2,
    borderColor: Colors.border.gray,
    alignItems: 'center',
  },
  activeModeCard: {
    backgroundColor: Colors.button.primary,
    borderColor: Colors.button.primary,
  },
  modeIcon: {
    fontSize: Typography.sizes['3xl'],
    marginBottom: 8,
  },
  modeName: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary.black,
    marginBottom: 4,
    textAlign: 'center',
  },
  activeModeName: {
    color: Colors.primary.white,
  },
  modeDescription: {
    fontSize: Typography.sizes.xs,
    color: Colors.primary.gray,
    textAlign: 'center',
    lineHeight: Typography.lineHeights.tight * Typography.sizes.xs,
  },
  activeModeDescription: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  currentModeInfo: {
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  currentModeTitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary.black,
    marginBottom: 12,
  },
  settingsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  settingItem: {
    width: (width - 80) / 2,
  },
  settingLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.primary.gray,
    marginBottom: 4,
  },
  settingValue: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.primary.black,
  },
});