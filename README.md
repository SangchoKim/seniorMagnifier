# 클리어뷰 (Senior Magnifier App)

> 시니어를 위한 스마트 돋보기 앱

시니어 사용자를 위해 특별히 설계된 React Native 모바일 돋보기 애플리케이션입니다. 읽기, 약품 확인, 세밀 작업 등 다양한 상황에 최적화된 프리셋 모드를 제공합니다.

## ✨ 주요 기능

- 📱 **실시간 카메라 확대**: 최대 10배까지 부드러운 줌 기능
- 🔧 **프리셋 모드**: 독서, 약품, 일반, 세밀작업용 최적화 설정
- 💡 **밝기/대비 조절**: 시야 상황에 맞는 화질 조정
- 📸 **사진 캡처**: 확대된 화면을 사진으로 저장
- 🔦 **플래시 지원**: 어두운 환경에서의 조명
- 📐 **가이드라인**: 중앙 정렬을 위한 십자선과 원형 가이드
- 📳 **햅틱 피드백**: 터치 확인을 위한 진동 피드백
- 💾 **설정 저장**: 사용자 설정 자동 저장

## 🎯 타겟 사용자

- 시력이 약한 시니어 사용자
- 작은 글씨 읽기가 어려운 분들
- 약품 라벨 확인이 필요한 분들
- 정밀한 작업을 하는 분들

## 📱 지원 플랫폼

- iOS 11.0 이상
- Android 6.0 (API level 23) 이상

## 🚀 시작하기

### 필요 조건

- Node.js 18.0 이상
- npm 또는 yarn
- Expo CLI
- iOS: Xcode 12+ (iOS 시뮬레이터용)
- Android: Android Studio (Android 에뮬레이터용)

### 설치

```bash
# 저장소 클론
git clone <repository-url>
cd SeniorMagnifierApp-RN

# 의존성 설치
npm install

# 개발 서버 시작
npm start
```

### 실행

#### Expo Go를 사용한 개발

```bash
# 개발 서버 시작
npm start

# QR 코드를 스캔하여 Expo Go 앱에서 실행
# 또는 터미널에서 선택:
# i - iOS 시뮬레이터에서 열기
# a - Android 에뮬레이터에서 열기
# w - 웹 브라우저에서 열기
```

#### 네이티브 빌드

```bash
# iOS에서 실행
npm run ios

# Android에서 실행
npm run android
```

## 🛠️ 개발

### 프로젝트 구조

```
src/
├── components/          # React Native 컴포넌트
│   ├── CameraView.tsx   # 메인 카메라 인터페이스
│   ├── ZoomControls.tsx # 줌 조절 컨트롤
│   ├── ModeSelector.tsx # 모드 선택 모달
│   ├── Settings.tsx     # 설정 모달
│   ├── ActionButtons.tsx# 액션 버튼들
│   └── Toast.tsx        # 토스트 알림
├── types/
│   ├── index.ts         # TypeScript 인터페이스
│   └── modes.ts         # 프리셋 모드 정의
├── styles/
│   ├── colors.ts        # 색상 상수
│   └── typography.ts    # 타이포그래피 시스템
├── utils/
│   └── storage.ts       # AsyncStorage 유틸리티
└── App.tsx             # 메인 앱 컴포넌트
```

### 주요 기술 스택

- **React Native**: 크로스 플랫폼 모바일 개발
- **Expo**: 개발 및 빌드 플랫폼
- **TypeScript**: 타입 안전성
- **Expo Camera**: 네이티브 카메라 기능
- **AsyncStorage**: 로컬 데이터 저장
- **Expo Haptics**: 햅틱 피드백
- **Expo Media Library**: 사진 저장

### 개발 가이드라인

1. **컴포넌트 작성**
   - 모든 컴포넌트는 TypeScript로 작성
   - Props 인터페이스 정의 필수
   - StyleSheet 사용으로 성능 최적화

2. **스타일링**
   - 중앙집중화된 색상/타이포그래피 시스템 사용
   - 64x64 이상의 터치 타겟 크기 유지
   - 시니어 친화적 고대비 디자인

3. **상태 관리**
   - React Hooks 사용
   - AsyncStorage로 설정 영속성
   - 에러 처리 및 폴백 로직 구현

## 📋 사용법

### 기본 사용법

1. **앱 실행**: 카메라 권한 허용
2. **줌 조절**: 하단 줌 컨트롤 사용
3. **모드 선택**: 우상단 모드 버튼으로 상황별 최적화
4. **설정 조정**: 좌상단 설정에서 밝기/대비 조절
5. **사진 촬영**: 하단 카메라 버튼으로 캡처

### 프리셋 모드

- **📖 독서 모드**: 3배 줌, 높은 대비 (문서/책 읽기)
- **💊 약품 모드**: 6배 줌, 최고 밝기 (약품 라벨 확인)
- **👁️ 일반 모드**: 2배 줌, 기본 설정 (일반적 사용)
- **🔧 세밀 작업**: 8배 줌, 가이드 표시 (바느질, 수리 등)

## 🔧 빌드 및 배포

### 개발 빌드

```bash
# 개발용 빌드 생성
npx expo install --fix
npx expo prebuild
```

### 프로덕션 빌드

```bash
# Expo Application Services 사용
npx expo install -g eas-cli
eas build --platform all
```

### 앱 스토어 배포

```bash
# iOS App Store
eas submit --platform ios

# Google Play Store  
eas submit --platform android
```

## 🧪 테스트

### 수동 테스트

```bash
# 물리적 기기에서 테스트 (권장)
npm start
# Expo Go 앱으로 QR 코드 스캔
```

### 테스트 체크리스트

- [ ] 카메라 권한 요청/거부 시나리오
- [ ] 모든 줌 레벨에서 성능 확인
- [ ] 각 프리셋 모드 동작 확인
- [ ] 플래시 기능 테스트
- [ ] 사진 캡처 및 저장 확인
- [ ] 설정 저장/로드 확인
- [ ] 다양한 화면 크기에서 UI 확인
- [ ] 햅틱 피드백 동작 확인

## 🐛 문제 해결

### 일반적인 문제

**Q: 카메라가 작동하지 않습니다**
A: 설정 > 개인정보보호 > 카메라에서 앱 권한을 확인하세요

**Q: 앱이 느리게 동작합니다**
A: 물리적 기기에서 테스트하세요. 시뮬레이터는 카메라 성능이 제한적입니다

**Q: 사진이 저장되지 않습니다**
A: 사진 라이브러리 접근 권한을 확인하세요

**Q: Node.js 버전 에러가 발생합니다**
A: Node.js 20+ 버전으로 업데이트하세요

### 디버깅

```bash
# 로그 확인
npx expo start --dev-client

# Metro 번들러 캐시 클리어
npx expo start --clear

# 의존성 재설치
rm -rf node_modules package-lock.json
npm install
```

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.

## 🤝 기여하기

1. 이 저장소를 포크하세요
2. 새로운 기능 브랜치를 만드세요 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋하세요 (`git commit -m 'Add amazing feature'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. Pull Request를 생성하세요

## 👨‍💻 개발자

- 개발자: [개발자 이름]
- 이메일: [이메일 주소]

## 📞 지원

문제가 있거나 기능 요청이 있으시면 [Issues](link-to-issues)에 등록해 주세요.

---

**클리어뷰**로 더 나은 시야를 경험하세요! 👀✨