export interface AppMode {
  id: string;
  name: string;
  icon: string;
  description: string;
  settings: {
    zoom: number;
    brightness: number;
    contrast: number;
    showGuides: boolean;
  };
}

export interface CameraViewProps {
  zoom: number;
  showGuides: boolean;
  brightness: number;
  contrast: number;
  isFlashOn: boolean;
}

export interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  minZoom?: number;
  maxZoom?: number;
}

export interface ModeSelectorProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export interface SettingsProps {
  brightness: number;
  contrast: number;
  showGuides: boolean;
  onBrightnessChange: (value: number) => void;
  onContrastChange: (value: number) => void;
  onShowGuidesChange: (value: boolean) => void;
}

export interface ActionButtonsProps {
  onCapture: () => void;
  onFlashToggle: () => void;
  isFlashOn: boolean;
}

export interface ToastProps {
  message: string;
  onHide: () => void;
  visible: boolean;
}