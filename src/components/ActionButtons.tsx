import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { ActionButtonsProps } from '../types';
import { Colors } from '../styles/colors';

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onCapture,
  onFlashToggle,
  isFlashOn
}) => {
  const [isCapturing, setIsCapturing] = useState(false);

  const handleCapture = async () => {
    setIsCapturing(true);
    
    // 햅틱 피드백
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // 버튼 애니메이션 효과
    setTimeout(() => setIsCapturing(false), 200);
    
    await onCapture();
  };

  const handleFlash = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onFlashToggle();
  };

  const handleGallery = () => {
    // 갤러리 기능 구현 예정
    Alert.alert('알림', '갤러리 기능은 곧 추가될 예정입니다');
  };

  return (
    <View style={styles.container}>
      {/* 플래시 버튼 */}
      <TouchableOpacity
        onPress={handleFlash}
        style={[
          styles.sideButton,
          isFlashOn && styles.activeFlashButton
        ]}
        activeOpacity={0.7}
      >
        <View style={styles.buttonContent}>
          <View style={styles.iconContainer}>
            <View style={[styles.flashIcon, isFlashOn && styles.activeFlashIcon]} />
          </View>
        </View>
      </TouchableOpacity>

      {/* 캡처 버튼 */}
      <TouchableOpacity
        onPress={handleCapture}
        style={[
          styles.captureButton,
          isCapturing && styles.capturingButton
        ]}
        activeOpacity={0.8}
      >
        <View style={styles.captureInner}>
          <View style={[styles.captureCenter, isCapturing && styles.capturingCenter]} />
        </View>
      </TouchableOpacity>

      {/* 갤러리 버튼 */}
      <TouchableOpacity
        onPress={handleGallery}
        style={styles.sideButton}
        activeOpacity={0.7}
      >
        <View style={styles.buttonContent}>
          <View style={styles.iconContainer}>
            <View style={styles.galleryIcon} />
            <View style={styles.galleryIconOverlay} />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: Colors.background.blackTransparent,
  },
  sideButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.background.whiteTransparent,
    borderWidth: 1,
    borderColor: Colors.border.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeFlashButton: {
    backgroundColor: Colors.button.primary,
    borderColor: Colors.button.primary,
  },
  buttonContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // 플래시 아이콘 (간단한 도형으로 구현)
  flashIcon: {
    width: 12,
    height: 20,
    backgroundColor: Colors.text.white,
    borderRadius: 2,
    position: 'relative',
  },
  activeFlashIcon: {
    backgroundColor: Colors.primary.white,
  },
  // 갤러리 아이콘 (간단한 사각형으로 구현)
  galleryIcon: {
    width: 20,
    height: 20,
    backgroundColor: Colors.background.whiteTransparent,
    borderWidth: 2,
    borderColor: Colors.text.white,
    borderRadius: 3,
  },
  galleryIconOverlay: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 16,
    height: 16,
    backgroundColor: Colors.text.white,
    borderRadius: 2,
    opacity: 0.7,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.background.whiteTransparent,
    borderWidth: 4,
    borderColor: Colors.border.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  capturingButton: {
    transform: [{ scale: 0.9 }],
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.background.whiteLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureCenter: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary.white,
  },
  capturingCenter: {
    backgroundColor: Colors.text.whiteSecondary,
  },
});