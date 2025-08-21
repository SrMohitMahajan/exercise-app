import { Exercise } from '../types';

// Placeholder images - these will be replaced with actual exercise images
const placeholderAvatar1 = require('../assets/barbell-bench-press.png');
const placeholderAvatar2 = require('../assets/front-and-back-lunges.png');
const placeholderAvatar3 = require('../assets/barbell-push-and-press.png');
const placeholderAvatar4 = require('../assets/overhead-shoulder-press.png');
const placeholderAvatar5 = require('../assets/donkey-calf-raise.png');

export const exercises: Exercise[] = [
  {
    id: '1',
    name: 'Barbell Bench Press',
    avatarImage: placeholderAvatar1,
    fullImages: [
        placeholderAvatar1,
        placeholderAvatar1,
        placeholderAvatar1,
    ],
    instructions: [
      'Lie on a flat bench with your feet planted firmly on the ground',
      'Grip the barbell slightly wider than shoulder width',
      'Lower the bar to your chest with controlled movement',
      'Press the bar back up to the starting position',
      'Keep your core tight and maintain proper form throughout'
    ],
    primaryMuscles: ['Chest (Pectoralis Major)', 'Triceps'],
    secondaryMuscles: ['Anterior Deltoids', 'Serratus Anterior'],
    videoUrl: 'https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/00251201.mp4'
  },
  {
    id: '2',
    name: 'Front and Back Lunges',
    avatarImage: placeholderAvatar2,
    fullImages: [placeholderAvatar2,
        placeholderAvatar2,
        placeholderAvatar2, 
    ],
    instructions: [
      'Stand with your feet hip-width apart',
      'Step forward with one leg and lower your body',
      'Keep your front knee aligned with your toes',
      'Push back to the starting position',
      'Alternate legs for each repetition'
    ],
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core'],
    videoUrl: 'https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/14601201.mp4'
  },
  {
    id: '3',
    name: 'Barbell Push and Press',
    avatarImage: placeholderAvatar3,
    fullImages: [placeholderAvatar3,
        placeholderAvatar3,
        placeholderAvatar3,
    ],
    instructions: [
      'Start with the barbell at shoulder level',
      'Dip down slightly by bending your knees',
      'Explosively drive the bar overhead using your legs',
      'Lock out your arms at the top',
      'Lower the bar back to shoulder level with control'
    ],
    primaryMuscles: ['Shoulders (Deltoids)', 'Triceps'],
    secondaryMuscles: ['Quadriceps', 'Core', 'Trapezius'],
    videoUrl: 'https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/00281201.mp4'
  },
  {
    id: '4',
    name: 'Overhead Shoulder Press',
    avatarImage: placeholderAvatar4,
    fullImages: [
        placeholderAvatar4,
        placeholderAvatar4,
        placeholderAvatar4,
    ],
    instructions: [
      'Stand with your feet shoulder-width apart',
      'Hold the barbell at shoulder level',
      'Press the bar directly overhead',
      'Keep your core tight and avoid arching your back',
      'Lower the bar back to shoulder level'
    ],
    primaryMuscles: ['Shoulders (Deltoids)', 'Triceps'],
    secondaryMuscles: ['Upper Chest', 'Trapezius', 'Core'],
    videoUrl: 'https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/04261201.mp4'
  },
  {
    id: '5',
    name: 'Donkey Calf Raise',
    avatarImage: placeholderAvatar5,
    fullImages: [
        placeholderAvatar5,
        placeholderAvatar5,
        placeholderAvatar5,
    ],
    instructions: [
      'Bend forward at the waist with your hands on a support',
      'Have a partner sit on your lower back',
      'Raise your heels as high as possible',
      'Hold the position briefly at the top',
      'Lower your heels back to the starting position'
    ],
    primaryMuscles: ['Calves (Gastrocnemius)', 'Soleus'],
    secondaryMuscles: ['Hamstrings', 'Lower Back'],
    videoUrl: 'https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/13731201.mp4'
  }
];
