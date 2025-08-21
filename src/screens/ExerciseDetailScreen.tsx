import React, { useState, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  Platform,
  Modal,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Video, ResizeMode, AVPlaybackStatus } from "expo-av";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList, Exercise } from "../types";
import AntDesign from "@expo/vector-icons/AntDesign";
const { width } = Dimensions.get("window");

type ExerciseDetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "ExerciseDetail"
>;

type ExerciseDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  "ExerciseDetail"
>;

interface Props {
  navigation: ExerciseDetailScreenNavigationProp;
  route: ExerciseDetailScreenRouteProp;
}

export const ExerciseDetailScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const insets = useSafeAreaInsets();
  const { exercise } = route.params;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const videoRef = useRef<Video>(null);

  const handleVideoPress = () => {
    if (exercise.videoUrl) {
      setShowVideo(true);
      setIsVideoLoading(true);
    } else {
      Alert.alert(
        "No Video Available",
        "Video for this exercise is not available.",
        [{ text: "OK" }]
      );
    }
  };

  const handleVideoClose = () => {
    setShowVideo(false);
    setIsVideoLoading(false);
    if (videoRef.current) {
      videoRef.current.stopAsync();
    }
  };

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setIsVideoLoading(false);

    
    }
  };

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.replayAsync();
    }
  };

  const renderImage = (imageSource: any, index: number) => (
    <View key={index} style={styles.imageContainer}>
      <Image source={imageSource} style={styles.exerciseImage} />
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 40 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <AntDesign name="arrowleft" size={24} color="black" />
          </TouchableOpacity>
          <Text style={styles.exerciseTitle}>{exercise.name}</Text>
        </View>

        {/* Exercise Images */}
        <View style={styles.imagesContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width
              );
              setCurrentImageIndex(index);
            }}
          >
            {exercise.fullImages.map((image, index) =>
              renderImage(image, index)
            )}
          </ScrollView>

          {/* Image Indicators */}
          <View style={styles.indicators}>
            {exercise.fullImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentImageIndex && styles.activeIndicator,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Exercise Information */}
        <View style={styles.content}>
          {/* Instructions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            {exercise.instructions.map((instruction, index) => (
              <View key={index} style={styles.instructionItem}>
                <Text style={styles.instructionNumber}>{index + 1}.</Text>
                <Text style={styles.instructionText}>{instruction}</Text>
              </View>
            ))}
          </View>

          {/* Muscle Groups */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Muscle Groups</Text>
            <View style={styles.muscleGroupsContainer}>
              <View style={styles.muscleGroup}>
                <Text style={styles.muscleGroupTitle}>Primary</Text>
                {exercise.primaryMuscles.map((muscle, index) => (
                  <Text key={index} style={styles.muscleText}>
                    • {muscle}
                  </Text>
                ))}
              </View>
              <View style={styles.muscleGroup}>
                <Text style={styles.muscleGroupTitle}>Secondary</Text>
                {exercise.secondaryMuscles.map((muscle, index) => (
                  <Text key={index} style={styles.muscleText}>
                    • {muscle}
                  </Text>
                ))}
              </View>
            </View>
          </View>

          {/* Video Button */}
          {exercise.videoUrl && (
            <TouchableOpacity
              style={styles.videoButton}
              onPress={handleVideoPress}
            >
              <Text style={styles.videoButtonText}>Watch Exercise Video</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {/* Video Modal */}
      <Modal
        visible={showVideo}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={handleVideoClose}
      >
        <View style={styles.videoModal}>
          <View style={styles.videoHeader}>
            <TouchableOpacity
              onPress={handleVideoClose}
              style={styles.closeButton}
            >
              {/* <Text style={styles.closeButtonText}>✕</Text> */}
              <AntDesign name="close" size={20} color="white" />
            </TouchableOpacity>
            <Text style={styles.videoTitle}>{exercise.name}</Text>
          </View>

          <View style={styles.videoContainer}>
            {isVideoLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Loading video...</Text>
              </View>
            )}

            <Video
              ref={videoRef}
              style={styles.video}
              source={{ uri: exercise.videoUrl! }}
              useNativeControls
              resizeMode={ResizeMode.CONTAIN}
              isLooping={true}
              onPlaybackStatusUpdate={onPlaybackStatusUpdate}
              shouldPlay={true}
            />

          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
    paddingTop: Platform.OS === "android" ? 10 : 16,
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "500",
  },
  exerciseTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
  },
  imagesContainer: {
    position: "relative",
  },
  imageContainer: {
    width: width,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  exerciseImage: {
    width: width - 40,
    height: 280,
    resizeMode: "contain",
  },
  indicators: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: "#007AFF",
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  instructionItem: {
    flexDirection: "row",
    marginBottom: 8,
    alignItems: "flex-start",
  },
  instructionNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007AFF",
    marginRight: 8,
    minWidth: 20,
  },
  instructionText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    flex: 1,
  },
  muscleGroupsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  muscleGroup: {
    flex: 1,
    marginRight: 16,
  },
  muscleGroupTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  muscleText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
    lineHeight: 20,
  },
  videoButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  videoButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  // Video Modal Styles
  videoModal: {
    flex: 1,
    backgroundColor: "#000",
  },
  videoHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    paddingTop: Platform.OS === "ios" ? 50 : 20,
  },
  closeButton: {
    marginRight: 16,
  },
  closeButtonText: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "500",
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    flex: 1,
  },
  videoContainer: {
    flex: 1,
    position: "relative",
  },
  video: {
    flex: 1,
    width: "100%",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    zIndex: 1,
  },
  loadingText: {
    color: "#ffffff",
    fontSize: 16,
    marginTop: 12,
    fontWeight: "500",
  },
  replayOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 1,
  },
  replayButton: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 40,
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  replayIcon: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
  },
  replayText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "500",
    marginTop: 4,
    opacity: 0.9,
  },
});
