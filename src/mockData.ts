import { Classroom, HistoryRow, Recommendation } from './types';

export const initialClassrooms: Classroom[] = [
  {
    id: 'room-101',
    nameKey: 'primaryClassroom',
    nameCustom: 'Primary 3/1 (ห้องเรียน ป.3/1)',
    building: 'Building A, Floor 2',
    capacity: 35,
    studentsPresent: 32,
    currentSensor: {
      pm25: 12,
      co2: 450,
      temp: 24.5,
      humidity: 55,
      timestamp: new Date().toISOString(),
    },
    history: [
      { id: 'h1', date: '2024-05-20', score: 95, pm25: 10, co2: 410, status: 'EXCELLENT' },
      { id: 'h2', date: '2024-05-19', score: 92, pm25: 14, co2: 450, status: 'EXCELLENT' },
      { id: 'h3', date: '2024-05-18', score: 88, pm25: 22, co2: 610, status: 'GOOD' },
      { id: 'h4', date: '2024-05-17', score: 78, pm25: 35, co2: 820, status: 'GOOD' },
      { id: 'h5', date: '2024-05-16', score: 65, pm25: 48, co2: 1100, status: 'FAIR' },
      { id: 'h6', date: '2024-05-15', score: 94, pm25: 11, co2: 430, status: 'EXCELLENT' },
      { id: 'h7', date: '2024-05-14', score: 91, pm25: 13, co2: 480, status: 'EXCELLENT' },
    ]
  },
  {
    id: 'room-lab2',
    nameKey: 'scienceLab',
    nameCustom: 'Science Lab 2 (ห้องปฏิบัติการวิทยาศาสตร์ 2)',
    building: 'Science Center, Floor 1',
    capacity: 40,
    studentsPresent: 38,
    currentSensor: {
      pm25: 28,
      co2: 780,
      temp: 23.0,
      humidity: 60,
      timestamp: new Date().toISOString(),
    },
    history: [
      { id: 'l1', date: '2024-05-20', score: 82, pm25: 22, co2: 680, status: 'GOOD' },
      { id: 'l2', date: '2024-05-19', score: 85, pm25: 18, co2: 620, status: 'GOOD' },
      { id: 'l3', date: '2024-05-18', score: 72, pm25: 32, co2: 890, status: 'FAIR' },
      { id: 'l4', date: '2024-05-17', score: 90, pm25: 12, co2: 460, status: 'EXCELLENT' },
      { id: 'l5', date: '2024-05-16', score: 88, pm25: 15, co2: 500, status: 'GOOD' },
      { id: 'l6', date: '2024-05-15', score: 86, pm25: 19, co2: 540, status: 'GOOD' },
      { id: 'l7', date: '2024-05-14', score: 89, pm25: 14, co2: 490, status: 'EXCELLENT' },
    ]
  },
  {
    id: 'room-comp1',
    nameKey: 'computerLab',
    nameCustom: 'Computer Room 1 (ห้องคอมพิวเตอร์ 1)',
    building: 'IT Building, Floor 3',
    capacity: 45,
    studentsPresent: 44,
    currentSensor: {
      pm25: 16,
      co2: 950,
      temp: 22.5,
      humidity: 50,
      timestamp: new Date().toISOString(),
    },
    history: [
      { id: 'c1', date: '2024-05-20', score: 75, pm25: 18, co2: 920, status: 'GOOD' },
      { id: 'c2', date: '2024-05-19', score: 79, pm25: 15, co2: 880, status: 'GOOD' },
      { id: 'c3', date: '2024-05-18', score: 62, pm25: 24, co2: 1150, status: 'FAIR' },
      { id: 'c4', date: '2024-05-17', score: 84, pm25: 14, co2: 710, status: 'GOOD' },
      { id: 'c5', date: '2024-05-16', score: 80, pm25: 16, co2: 780, status: 'GOOD' },
      { id: 'c6', date: '2024-05-15', score: 82, pm25: 15, co2: 740, status: 'GOOD' },
      { id: 'c7', date: '2024-05-14', score: 88, pm25: 12, co2: 600, status: 'EXCELLENT' },
    ]
  }
];

export const initialRecommendations: Recommendation[] = [
  {
    id: 'rec-1',
    iconName: 'window',
    titleKey: 'rec1Title',
    descKey: 'rec1Desc',
    type: 'air',
    applied: false,
  },
  {
    id: 'rec-2',
    iconName: 'lightbulb',
    titleKey: 'rec2Title',
    descKey: 'rec2Desc',
    type: 'light',
    applied: false,
  },
  {
    id: 'rec-3',
    iconName: 'wind',
    titleKey: 'rec3Title',
    descKey: 'rec3Desc',
    type: 'air',
    applied: false,
  }
];
