import { AppMode } from './index';

export const presetModes: AppMode[] = [
  {
    id: 'reading',
    name: '독서 모드',
    icon: '📖',
    description: '문서나 책 읽기에 최적화',
    settings: {
      zoom: 3,
      brightness: 110,
      contrast: 120,
      showGuides: true
    }
  },
  {
    id: 'medicine',
    name: '약품 모드',
    icon: '💊',
    description: '약품 라벨 확인용 고배율',
    settings: {
      zoom: 6,
      brightness: 120,
      contrast: 130,
      showGuides: true
    }
  },
  {
    id: 'general',
    name: '일반 모드',
    icon: '👁️',
    description: '기본 돋보기 기능',
    settings: {
      zoom: 2,
      brightness: 100,
      contrast: 100,
      showGuides: false
    }
  },
  {
    id: 'detail',
    name: '세밀 작업',
    icon: '🔧',
    description: '바느질, 수리 등 정밀 작업용',
    settings: {
      zoom: 8,
      brightness: 130,
      contrast: 110,
      showGuides: true
    }
  }
];