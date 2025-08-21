import { ImageSourcePropType } from 'react-native';

export interface Exercise {
  id: string;
  name: string;
  avatarImage: ImageSourcePropType;
  fullImages: ImageSourcePropType[];
  instructions: string[];
  primaryMuscles: string[];
  secondaryMuscles: string[];
  videoUrl?: string;
}

export type RootStackParamList = {
  ExerciseList: undefined;
  ExerciseDetail: { exercise: Exercise };
};
