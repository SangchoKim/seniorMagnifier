import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Alert } from 'react-native';
import { Camera, CameraType, FlashMode } from 'expo-camera';
import { CameraViewProps } from '../types';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';

const { width, height } = Dimensions.get('window');

export const CameraView: React.FC<CameraViewProps> = ({
  zoom,
  showGuides,
  brightness,
  contrast,
  isFlashOn
}) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const cameraRef = useRef<Camera>(null);

  useEffect(() => {
    requestCameraPermission();
  }, []);

  const requestCameraPermission = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      if (status !== 'granted') {
        setIsDemoMode(true);
        Alert.alert(
          '카메라 권한 필요',
          '카메라를 사용하려면 권한이 필요합니다. 설정에서 권한을 허용해주세요.',
          [
            { text: '데모 모드 사용', onPress: () => setIsDemoMode(true) },
            { text: '다시 시도', onPress: requestCameraPermission }
          ]
        );
      }
      setIsLoading(false);
    } catch (error) {
      console.error('카메라 권한 요청 오류:', error);
      setIsDemoMode(true);
      setIsLoading(false);
    }
  };

  const renderDemoMode = () => (
    <View style={styles.demoContainer}>
      {/* 그리드 패턴 */}
      <View style={styles.gridPattern}>
        {Array.from({ length: 48 }, (_, i) => (
          <View key={i} style={styles.gridCell} />
        ))}
      </View>
      
      <View style={styles.demoContent}>
        <View style={styles.demoBadge}>
          <Text style={styles.demoBadgeText}>데모 모드</Text>
        </View>
        
        <Text style={styles.demoTitle}>클리어뷰</Text>
        <Text style={styles.demoSubtitle}>줌 기능을 테스트해보세요</Text>
        <View style={styles.zoomDisplay}>
          <Text style={styles.zoomText}>현재 배율: {zoom.toFixed(1)}x</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.cameraButton}
          onPress={requestCameraPermission}
        >
          <Text style={styles.cameraButtonText}>📷 실제 카메라 사용하기</Text>
        </TouchableOpacity>
        
        <Text style={styles.permissionText}>카메라 권한을 허용해주세요</Text>
        <Text style={styles.instructionText}>
          설정에서 카메라 접근을 허용하세요
        </Text>
        
        {/* 샘플 텍스트들 */}
        <View style={styles.sampleTexts}>
          <Text style={styles.sampleTextSmall}>작은 글씨 테스트 - 12px</Text>
          <Text style={styles.sampleTextTiny}>매우 작은 글씨 - 10px</Text>
          <Text style={styles.sampleTextMicro}>극소 글씨 - 8px (돋보기로 확대해보세요)</Text>
        </View>
        
        {/* 약품 라벨 시뮬레이션 */}
        <View style={styles.medicineLabel}>
          <View style={styles.labelContent}>
            <Text style={styles.labelTitle}>💊 타이레놀정 500mg</Text>
            <Text style={styles.labelInfo}>성분: 아세트아미노펜</Text>
            <Text style={styles.labelInfo}>용법: 1일 3회, 1회 1정</Text>
            <Text style={styles.labelInfo}>제조일: 2024.01.15</Text>
            <Text style={styles.labelInfo}>유효기한: 2027.01.14</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderGuides = () => {
    if (!showGuides) return null;
    
    return (
      <View style={styles.guidesContainer}>
        {/* 십자선 */}
        <View style={styles.crosshairHorizontal} />
        <View style={styles.crosshairVertical} />
        
        {/* 중앙 원형 가이드 */}
        <View style={styles.centerCircle} />
        
        {/* 줌 배율 표시 */}
        <View style={styles.zoomIndicator}>
          <Text style={styles.zoomIndicatorText}>
            {zoom.toFixed(1)}x {isDemoMode ? '(데모 모드)' : ''}
          </Text>
        </View>
        
        {/* 데모 모드 전환 버튼 */}
        {!isDemoMode && hasPermission && (
          <TouchableOpacity
            style={styles.demoToggleButton}
            onPress={() => setIsDemoMode(true)}
          >
            <Text style={styles.demoToggleText}>데모로 전환</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <Text style={styles.loadingIcon}>📷</Text>
      <Text style={styles.loadingText}>카메라 연결 중...</Text>
      <Text style={styles.loadingSubtext}>카메라 권한을 허용해주세요</Text>
    </View>
  );

  const getCameraStyle = () => ({
    ...styles.camera,
    transform: [{ scale: zoom }],
    // React Native에서는 CSS filter 대신 다른 방법 사용 필요
  });

  if (isLoading) {
    return (
      <View style={styles.container}>
        {renderLoadingState()}
        {renderGuides()}
      </View>
    );
  }

  if (isDemoMode || !hasPermission) {
    return (
      <View style={styles.container}>
        {renderDemoMode()}
        {renderGuides()}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={getCameraStyle()}
        type={CameraType.back}
        flashMode={isFlashOn ? FlashMode.torch : FlashMode.off}
        zoom={Math.min(zoom / 10, 1)} // Expo Camera zoom은 0-1 범위
      />
      {renderGuides()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.black,
    position: 'relative',
  },
  camera: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  demoContainer: {
    flex: 1,
    backgroundColor: '#444444',
    position: 'relative',
  },
  gridPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    opacity: 0.2,
  },
  gridCell: {
    width: width / 8,
    height: height / 6,
    borderWidth: 1,
    borderColor: Colors.border.whiteLight,
  },
  demoContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  demoBadge: {
    backgroundColor: Colors.button.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 16,
  },
  demoBadgeText: {
    color: Colors.text.white,
    fontSize: Typography.sizes.sm,
  },
  demoTitle: {
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text.white,
    marginBottom: 16,
  },
  demoSubtitle: {
    fontSize: Typography.sizes.xl,
    color: Colors.text.white,
    marginBottom: 8,
    textAlign: 'center',
  },
  zoomDisplay: {
    backgroundColor: Colors.background.blackLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 24,
  },
  zoomText: {
    fontSize: Typography.sizes.lg,
    color: Colors.text.white,
    textAlign: 'center',
  },
  cameraButton: {
    backgroundColor: Colors.primary.white,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  cameraButtonText: {
    color: Colors.primary.black,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.medium,
  },
  permissionText: {
    fontSize: Typography.sizes.sm,
    color: Colors.text.whiteSecondary,
    marginBottom: 8,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: Typography.sizes.xs,
    color: Colors.text.whiteTertiary,
    marginBottom: 32,
    textAlign: 'center',
  },
  sampleTexts: {
    alignItems: 'center',
    marginBottom: 32,
  },
  sampleTextSmall: {
    fontSize: Typography.sizes.xs,
    color: Colors.text.white,
    marginBottom: 8,
  },
  sampleTextTiny: {
    fontSize: 10,
    color: Colors.text.white,
    marginBottom: 8,
  },
  sampleTextMicro: {
    fontSize: 8,
    color: Colors.text.white,
  },
  medicineLabel: {
    backgroundColor: Colors.background.whiteLight,
    padding: 16,
    borderRadius: 8,
    maxWidth: 300,
  },
  labelContent: {
    backgroundColor: Colors.primary.white,
    padding: 8,
    borderRadius: 4,
  },
  labelTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary.black,
    marginBottom: 4,
  },
  labelInfo: {
    fontSize: Typography.sizes.xs,
    color: Colors.primary.gray,
    lineHeight: Typography.lineHeights.tight * Typography.sizes.xs,
  },
  guidesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  crosshairHorizontal: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.background.whiteTransparent,
    marginTop: -1,
  },
  crosshairVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: 2,
    backgroundColor: Colors.background.whiteTransparent,
    marginLeft: -1,
  },
  centerCircle: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 96,
    height: 96,
    borderWidth: 2,
    borderColor: Colors.border.white,
    borderRadius: 48,
    marginTop: -48,
    marginLeft: -48,
  },
  zoomIndicator: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: Colors.background.blackLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  zoomIndicatorText: {
    fontSize: Typography.sizes.sm,
    color: Colors.text.whiteSecondary,
  },
  demoToggleButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: Colors.background.blackLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border.white,
    pointerEvents: 'auto',
  },
  demoToggleText: {
    fontSize: Typography.sizes.sm,
    color: Colors.text.white,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingIcon: {
    fontSize: Typography.sizes['3xl'],
    marginBottom: 16,
  },
  loadingText: {
    fontSize: Typography.sizes.xl,
    color: Colors.text.white,
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: Typography.sizes.sm,
    color: Colors.text.whiteSecondary,
    textAlign: 'center',
  },
});