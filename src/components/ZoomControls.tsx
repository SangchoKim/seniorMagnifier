import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ZoomControlsProps } from '../types';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';

export const ZoomControls: React.FC<ZoomControlsProps> = ({
  zoom,
  onZoomChange,
  minZoom = 1,
  maxZoom = 10
}) => {
  const presetZooms = [2, 5, 8];

  const handleZoomIn = () => {
    const newZoom = Math.min(zoom + 0.5, maxZoom);
    onZoomChange(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoom - 0.5, minZoom);
    onZoomChange(newZoom);
  };

  const handlePresetZoom = (presetZoom: number) => {
    onZoomChange(presetZoom);
  };

  return (
    <View style={styles.container}>
      {/* 줌 아웃 버튼 */}
      <TouchableOpacity
        onPress={handleZoomOut}
        disabled={zoom <= minZoom}
        style={[
          styles.zoomButton,
          styles.roundButton,
          zoom <= minZoom && styles.disabledButton
        ]}
        activeOpacity={0.7}
      >
        <Text style={[styles.zoomButtonText, styles.zoomSymbol]}>−</Text>
      </TouchableOpacity>

      {/* 프리셋 줌 버튼들 */}
      {presetZooms.map((presetZoom) => (
        <TouchableOpacity
          key={presetZoom}
          onPress={() => handlePresetZoom(presetZoom)}
          style={[
            styles.presetButton,
            zoom === presetZoom ? styles.activePresetButton : styles.inactivePresetButton
          ]}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.presetButtonText,
            zoom === presetZoom ? styles.activePresetText : styles.inactivePresetText
          ]}>
            {presetZoom}x
          </Text>
        </TouchableOpacity>
      ))}

      {/* 줌 인 버튼 */}
      <TouchableOpacity
        onPress={handleZoomIn}
        disabled={zoom >= maxZoom}
        style={[
          styles.zoomButton,
          styles.roundButton,
          zoom >= maxZoom && styles.disabledButton
        ]}
        activeOpacity={0.7}
      >
        <Text style={[styles.zoomButtonText, styles.zoomSymbol]}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: Colors.background.blackTransparent,
    gap: 12,
  },
  zoomButton: {
    width: 64,
    height: 64,
    backgroundColor: Colors.background.whiteTransparent,
    borderWidth: 1,
    borderColor: Colors.border.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundButton: {
    borderRadius: 32,
  },
  zoomButtonText: {
    color: Colors.text.white,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.light,
  },
  zoomSymbol: {
    lineHeight: Typography.sizes['2xl'] * 1.1,
    textAlignVertical: 'center',
  },
  presetButton: {
    width: 64,
    height: 64,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activePresetButton: {
    backgroundColor: Colors.primary.white,
  },
  inactivePresetButton: {
    backgroundColor: Colors.background.whiteTransparent,
    borderWidth: 1,
    borderColor: Colors.border.white,
  },
  presetButtonText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.medium,
  },
  activePresetText: {
    color: Colors.primary.black,
  },
  inactivePresetText: {
    color: Colors.text.white,
  },
  disabledButton: {
    opacity: 0.5,
  },
});