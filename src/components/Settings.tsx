import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Switch,
} from 'react-native';
import { SettingsProps } from '../types';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';

export const Settings: React.FC<SettingsProps> = ({
  brightness,
  contrast,
  showGuides,
  onBrightnessChange,
  onContrastChange,
  onShowGuidesChange,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const renderSlider = (
    label: string,
    value: number,
    onValueChange: (value: number) => void,
    min: number = 50,
    max: number = 150
  ) => {
    const percentage = ((value - min) / (max - min)) * 100;
    
    return (
      <View style={styles.sliderContainer}>
        <View style={styles.sliderHeader}>
          <Text style={styles.sliderLabel}>{label}</Text>
          <Text style={styles.sliderValue}>{value}%</Text>
        </View>
        
        <View style={styles.sliderTrack}>
          <View style={[styles.sliderFill, { width: `${percentage}%` }]} />
          <View style={[styles.sliderThumb, { left: `${percentage}%` }]} />
        </View>
        
        <View style={styles.sliderControls}>
          <TouchableOpacity
            onPress={() => onValueChange(Math.max(min, value - 10))}
            style={styles.sliderButton}
          >
            <Text style={styles.sliderButtonText}>−</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => onValueChange(Math.min(max, value + 10))}
            style={styles.sliderButton}
          >
            <Text style={styles.sliderButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setIsModalVisible(true)}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>⚙️</Text>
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
            <Text style={styles.modalTitle}>설정</Text>
            <TouchableOpacity
              onPress={() => setIsModalVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* 밝기 조절 */}
            {renderSlider('밝기', brightness, onBrightnessChange, 50, 150)}
            
            {/* 대비 조절 */}
            {renderSlider('대비', contrast, onContrastChange, 50, 150)}
            
            {/* 가이드 표시 토글 */}
            <View style={styles.toggleContainer}>
              <View style={styles.toggleHeader}>
                <Text style={styles.toggleLabel}>가이드 표시</Text>
                <Switch
                  value={showGuides}
                  onValueChange={onShowGuidesChange}
                  trackColor={{ false: '#E0E0E0', true: Colors.button.primary }}
                  thumbColor={showGuides ? Colors.primary.white : '#F4F3F4'}
                />
              </View>
              <Text style={styles.toggleDescription}>
                화면에 십자선과 중앙 원형 가이드를 표시합니다
              </Text>
            </View>

            {/* 설정 정보 */}
            <View style={styles.infoContainer}>
              <Text style={styles.infoTitle}>설정 정보</Text>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>현재 밝기:</Text>
                <Text style={styles.infoValue}>{brightness}%</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>현재 대비:</Text>
                <Text style={styles.infoValue}>{contrast}%</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>가이드 표시:</Text>
                <Text style={styles.infoValue}>{showGuides ? '켜짐' : '꺼짐'}</Text>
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
  buttonText: {
    fontSize: Typography.sizes['2xl'],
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
  sliderContainer: {
    marginBottom: 32,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sliderLabel: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.medium,
    color: Colors.primary.black,
  },
  sliderValue: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.button.primary,
  },
  sliderTrack: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 16,
    position: 'relative',
  },
  sliderFill: {
    height: 8,
    backgroundColor: Colors.button.primary,
    borderRadius: 4,
  },
  sliderThumb: {
    position: 'absolute',
    top: -8,
    width: 24,
    height: 24,
    backgroundColor: Colors.primary.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.button.primary,
    marginLeft: -12,
  },
  sliderControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderButton: {
    width: 48,
    height: 48,
    backgroundColor: '#F0F0F0',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderButtonText: {
    fontSize: Typography.sizes.xl,
    color: Colors.primary.black,
    fontWeight: Typography.weights.bold,
  },
  toggleContainer: {
    marginBottom: 32,
  },
  toggleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  toggleLabel: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.medium,
    color: Colors.primary.black,
  },
  toggleDescription: {
    fontSize: Typography.sizes.sm,
    color: Colors.primary.gray,
    lineHeight: Typography.lineHeights.relaxed * Typography.sizes.sm,
  },
  infoContainer: {
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary.black,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: Typography.sizes.base,
    color: Colors.primary.gray,
  },
  infoValue: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.medium,
    color: Colors.primary.black,
  },
});