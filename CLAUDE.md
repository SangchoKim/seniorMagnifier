# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Senior Magnifier App (클리어뷰) is a React Native mobile application built with Expo, designed as a magnifying glass tool for elderly users. The app provides camera-based magnification with preset modes for different use cases like reading, medicine labels, and detail work.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run start
# or
npx expo start

# Run on iOS simulator
npm run ios
# or
npx expo run:ios

# Run on Android emulator
npm run android  
# or
npx expo run:android

# Build for production
npx expo build
```

## Architecture & Structure

### Project Structure
```
src/
  components/          # React Native components
    CameraView.tsx     # Main camera interface with native permissions
    ZoomControls.tsx   # Zoom adjustment controls
    ModeSelector.tsx   # Preset mode selection modal
    Settings.tsx       # App settings modal
    ActionButtons.tsx  # Camera controls with haptic feedback
    Toast.tsx         # Toast notification component
  types/
    index.ts          # TypeScript interfaces
    modes.ts          # Preset mode definitions
  styles/
    colors.ts         # Color constants
    typography.ts     # Typography system
  utils/
    storage.ts        # AsyncStorage utilities
  App.tsx            # Main application component
```

### Core Application Architecture
- **App.tsx**: Main application component managing global state and navigation
- **Native Dependencies**: Expo Camera, AsyncStorage, Media Library, Haptics
- **State Management**: React hooks with AsyncStorage persistence
- **Styling**: React Native StyleSheet with custom design system

### Component Architecture
The app follows React Native patterns with native API integration:

- **CameraView**: Native camera integration using Expo Camera API with permission handling and demo mode fallback
- **ModeSelector**: Modal-based preset mode management with touch-optimized interface
- **ZoomControls**: Touch-friendly zoom controls with preset zoom levels
- **Settings**: Modal settings interface with custom slider and toggle components
- **ActionButtons**: Native haptic feedback integration for camera controls
- **Toast**: Animated toast notifications using React Native Animated API

### Key Technical Features
- **Native Camera Integration**: Uses Expo Camera with proper permission handling
- **AsyncStorage Persistence**: Settings saved to device storage
- **Haptic Feedback**: Native haptic feedback for better UX
- **Modal Navigation**: Native modal presentations for settings and mode selection
- **Gesture Support**: Touch gestures for zoom control
- **Demo Mode**: Fallback mode when camera permissions are denied

### State Management Pattern
- React useState hooks for local state management
- Global app state in App.tsx passed down via props
- AsyncStorage for persistent settings with structured data
- Mode switching automatically updates related camera settings

### Native API Integration
- **expo-camera**: Camera access and controls
- **expo-media-library**: Photo saving and gallery access
- **@react-native-async-storage/async-storage**: Persistent storage
- **expo-haptics**: Tactile feedback
- **react-native-gesture-handler**: Touch gesture recognition

## Development Patterns

### TypeScript Integration
- Strict type definitions for all components and data structures
- Custom interfaces for props and state management
- Type-safe storage utilities and mode definitions

### Styling System
- Custom design system with centralized colors and typography
- React Native StyleSheet for performance optimization
- Responsive design using Dimensions API
- Dark theme optimized for senior users

### Error Handling
- Graceful camera permission handling with fallback modes
- Try-catch blocks for async operations
- User-friendly error messages and recovery options
- Console logging for debugging

### Performance Optimization
- Native driver animations for smooth performance
- Optimized StyleSheet usage
- Proper cleanup of native resources (camera streams)
- Efficient re-rendering with proper dependency arrays

## Special Considerations

### Accessibility & Senior-Friendly Design
- Large touch targets (64x64 minimum)
- High contrast colors for better visibility
- Simple navigation with clear visual hierarchy
- Haptic feedback for confirmation
- Korean language UI with cultural considerations

### Camera Permission Handling
- Automatic permission requests on app launch
- Graceful degradation to demo mode on permission denial
- Clear permission explanation messages
- Manual camera reactivation option

### Cross-Platform Compatibility
- iOS and Android specific configurations
- Platform-specific permission handling
- Native styling differences accommodation
- Expo managed workflow for easier deployment

### Testing Considerations
- Camera functionality requires physical device testing
- Permission flows need manual testing
- Haptic feedback testing on actual devices
- Performance testing on older devices for senior users

## Native Dependencies

### Required Permissions
- **Camera**: For magnifier functionality
- **Media Library**: For saving captured images
- **Storage**: For settings persistence

### Expo Plugins Configuration
- Camera plugin with usage descriptions
- Media Library plugin with save permissions
- Proper iOS Info.plist and Android manifest permissions

## Build and Deployment

### Development Build
```bash
# Create development build for testing
npx expo install --fix
npx expo prebuild
```

### Production Build
```bash
# Build for app stores
eas build --platform all
```

### Testing
- Use physical devices for camera functionality
- Test permission flows manually
- Verify haptic feedback on supported devices
- Test on various screen sizes and orientations