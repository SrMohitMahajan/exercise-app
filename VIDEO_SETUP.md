# Video Setup Guide

## How to Get Video URLs from Lyfta

### Step 1: Access Lyfta
1. Go to https://www.lyfta.app/ko
2. Create an account or login
3. Navigate to the exercises section

### Step 2: Find Exercise Videos
For each exercise, you need to:
1. Search for the exercise (e.g., "Barbell Bench Press")
2. Click on the exercise to view details
3. Look for the video player

### Step 3: Extract Video URL
1. **Right-click** on the video player
2. Select **"Inspect Element"** or **"Inspect"**
3. Look for the `<video>` tag in the HTML
4. Find the `src` attribute - this is your video URL
5. Copy the URL (it should end with `.mp4` or similar video format)

### Step 4: Update the App
Replace the placeholder URLs in `src/data/exercises.ts`:

```typescript
// Current placeholder URLs (replace these):
videoUrl: 'https://lyftaweb.s3.us-east-2.amazonaws.com/GymvisualMP4/00251201.mp4'

// Replace with actual Lyfta video URLs like:
videoUrl: 'https://actual-lyfta-video-url.mp4'
```

### Step 5: Test the Videos
1. Run the app: `npm start`
2. Navigate to any exercise
3. Tap "Watch Exercise Video"
4. The video should play within the app

## Video URL Format Requirements

- **Format**: Direct MP4 video URLs
- **Access**: Publicly accessible (no authentication required)
- **Size**: Optimized for mobile streaming
- **Duration**: Typically 10-30 seconds per exercise

## Troubleshooting

### Video Won't Play
- Check if the URL is accessible in a browser
- Ensure the URL ends with a video file extension (.mp4, .mov, etc.)
- Verify the video format is supported by Expo AV

### Video URL Not Found
- Some exercises might not have videos on Lyfta
- You can use placeholder videos or remove the videoUrl property
- Consider using similar exercise videos as alternatives

## Example Video URLs Structure

```typescript
// Barbell Bench Press
videoUrl: 'https://lyfta-videos.com/bench-press.mp4'

// Front and Back Lunges  
videoUrl: 'https://lyfta-videos.com/lunges.mp4'

// Barbell Push and Press
videoUrl: 'https://lyfta-videos.com/push-press.mp4'

// Overhead Shoulder Press
videoUrl: 'https://lyfta-videos.com/shoulder-press.mp4'

// Donkey Calf Raise
videoUrl: 'https://lyfta-videos.com/calf-raise.mp4'
```

## Current Status

✅ **Video Player**: Implemented with full-screen modal
✅ **Controls**: Native video controls included
✅ **Error Handling**: Graceful fallback for missing videos
✅ **Auto-close**: Modal closes when video finishes

🔄 **Next Step**: Replace placeholder URLs with actual Lyfta video URLs
