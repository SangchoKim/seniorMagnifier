import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as MediaLibrary from 'expo-media-library';
import { CameraView, CameraViewHandle } from './components/CameraView';
import { ZoomControls } from './components/ZoomControls';
import { ModeSelector } from './components/ModeSelector';
import { Settings } from './components/Settings';
import { ActionButtons } from './components/ActionButtons';
import { Toast } from './components/Toast';
import { AppMode } from './types';
import { presetModes } from './types/modes';
import { StorageUtils, StoredSettings } from './utils/storage';
import { Colors } from './styles/colors';
import { Typography } from './styles/typography';

export default function App() {
  const cameraRef = useRef<CameraViewHandle>(null);
  // 기본 설정 상태
  const [zoom, setZoom] = useState(2);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [showGuides, setShowGuides] = useState(true);
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [currentMode, setCurrentMode] = useState<AppMode>(presetModes[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isToastVisible, setIsToastVisible] = useState(false);

  // 앱 초기화
  useEffect(() => {
    initializeApp();
  }, []);

  // 설정 변경 시 저장
  useEffect(() => {
    saveSettings();
  }, [zoom, brightness, contrast, showGuides, currentMode]);

  const initializeApp = async () => {
    // 미디어 라이브러리 권한 요청
    await requestMediaLibraryPermission();
    // 저장된 설정 로드
    await loadSettings();
  };

  const requestMediaLibraryPermission = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          '저장 권한 필요',
          '사진을 저장하려면 미디어 라이브러리 접근 권한이 필요합니다.',
          [{ text: '확인' }]
        );
      }
    } catch (error) {
      console.error('미디어 라이브러리 권한 요청 오류:', error);
    }
  };

  const loadSettings = async () => {
    try {
      const savedSettings = await StorageUtils.loadSettings();
      if (savedSettings) {
        setZoom(savedSettings.zoom || 2);
        setBrightness(savedSettings.brightness || 100);
        setContrast(savedSettings.contrast || 100);
        setShowGuides(savedSettings.showGuides ?? true);
        
        // 저장된 모드가 있다면 로드
        if (savedSettings.currentModeId) {
          const savedMode = presetModes.find(mode => mode.id === savedSettings.currentModeId);
          if (savedMode) {
            setCurrentMode(savedMode);
          }
        }
      }
    } catch (error) {
      console.error('설정 로드 오류:', error);
    }
  };

  const saveSettings = async () => {
    try {
      const settings: StoredSettings = {
        zoom,
        brightness,
        contrast,
        showGuides,
        currentModeId: currentMode.id
      };
      await StorageUtils.saveSettings(settings);
    } catch (error) {
      console.error('설정 저장 오류:', error);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
  };

  const hideToast = () => {
    setIsToastVisible(false);
    setTimeout(() => setToastMessage(null), 200);
  };

  // 모드 변경 시 해당 모드의 설정 적용
  const handleModeChange = (mode: AppMode) => {
    setCurrentMode(mode);
    setZoom(mode.settings.zoom);
    setBrightness(mode.settings.brightness);
    setContrast(mode.settings.contrast);
    setShowGuides(mode.settings.showGuides);
    showToast(`${mode.name}로 전환되었습니다`);
  };

  // 플래시 토글
  const handleFlashToggle = () => {
    setIsFlashOn(!isFlashOn);
    showToast(isFlashOn ? '플래시가 꺼졌습니다' : '플래시가 켜졌습니다');
  };

  // 화면 캡처
  const handleCapture = async () => {
    try {
      if (!cameraRef.current) {
        showToast('카메라가 준비되지 않았습니다');
        return;
      }

      const photo = await cameraRef.current.takePicture();

      if (!photo) {
        showToast('사진 촬영에 실패했습니다');
        return;
      }

      // 미디어 라이브러리에 저장
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status === 'granted') {
        const asset = await MediaLibrary.createAssetAsync(photo.uri);
        await MediaLibrary.createAlbumAsync('클리어뷰', asset, false);
        showToast('사진이 저장되었습니다');
      } else {
        showToast('저장 권한이 없습니다');
      }
    } catch (error) {
      showToast('캡처 중 오류가 발생했습니다');
      console.error('캡처 오류:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor={Colors.primary.black}
        hidden={Platform.OS === 'android'} // Android에서 풀스크린
      />
      
      {/* 상단 컨트롤 바 */}
      <View style={styles.topBar}>
        <Settings
          brightness={brightness}
          contrast={contrast}
          showGuides={showGuides}
          onBrightnessChange={setBrightness}
          onContrastChange={setContrast}
          onShowGuidesChange={setShowGuides}
        />
        
        <View style={styles.titleContainer}>
          <Text style={styles.title}>클리어뷰</Text>
          <Text style={styles.subtitle}>{currentMode.name}</Text>
        </View>
        
        <ModeSelector
          currentMode={currentMode}
          onModeChange={handleModeChange}
        />
      </View>

      {/* 메인 카메라 뷰 */}
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          zoom={zoom}
          showGuides={showGuides}
          brightness={brightness}
          contrast={contrast}
          isFlashOn={isFlashOn}
        />
      </View>

      {/* 줌 컨트롤 */}
      <ZoomControls
        zoom={zoom}
        onZoomChange={setZoom}
        minZoom={1}
        maxZoom={10}
      />

      {/* 하단 액션 버튼들 */}
      <ActionButtons
        onCapture={handleCapture}
        onFlashToggle={handleFlashToggle}
        isFlashOn={isFlashOn}
      />

      {/* 도움말 영역 */}
      <View style={styles.helpContainer}>
        <Text style={styles.helpText}>
          📱 화면을 두 손가락으로 확대/축소할 수 있습니다
        </Text>
      </View>

      {/* 토스트 메시지 */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          visible={isToastVisible}
          onHide={hideToast}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.black,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.background.blackTransparent,
  },
  titleContainer: {
    alignItems: 'center',
  },
  title: {
    color: Colors.text.white,
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.medium,
  },
  subtitle: {
    color: Colors.text.whiteSecondary,
    fontSize: Typography.sizes.sm,
    marginTop: 2,
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  helpContainer: {
    backgroundColor: Colors.background.blackTransparent,
    paddingVertical: 8,
    alignItems: 'center',
  },
  helpText: {
    color: Colors.text.whiteTertiary,
    fontSize: Typography.sizes.sm,
    textAlign: 'center',
  },
});