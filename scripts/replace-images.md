# Image Replacement Script

## Steps to replace placeholder images with actual exercise images:

### 1. Create Images in Figma
- Open Figma and create the required rectangular shapes
- Design exercise images following the deadlift example style
- Export as PNG with transparent background

### 2. Replace Avatar Images
Replace the following files in `src/assets/`:

```
placeholder-avatar.png → barbell-bench-press-avatar.png
placeholder-avatar.png → lunges-avatar.png  
placeholder-avatar.png → push-press-avatar.png
placeholder-avatar.png → overhead-press-avatar.png
placeholder-avatar.png → donkey-calf-avatar.png
```

### 3. Replace Full Exercise Images
Replace the following files in `src/assets/`:

**Barbell Bench Press:**
```
placeholder-1.png → barbell-bench-press-1.png
placeholder-2.png → barbell-bench-press-2.png
placeholder-3.png → barbell-bench-press-3.png
```

**Front and Back Lunges:**
```
placeholder-1.png → lunges-1.png
placeholder-2.png → lunges-2.png
placeholder-3.png → lunges-3.png
placeholder-4.png → lunges-4.png
```

**Barbell Push and Press:**
```
placeholder-1.png → push-press-1.png
placeholder-2.png → push-press-2.png
placeholder-3.png → push-press-3.png
```

**Overhead Shoulder Press:**
```
placeholder-1.png → overhead-press-1.png
placeholder-2.png → overhead-press-2.png
```

**Donkey Calf Raise:**
```
placeholder-1.png → donkey-calf-1.png
placeholder-2.png → donkey-calf-2.png
```

### 4. Update Exercise Data
Update `src/data/exercises.ts` to use the new image names:

```typescript
// Replace placeholder imports with actual image imports
const barbellBenchPressAvatar = require('../assets/barbell-bench-press-avatar.png');
const barbellBenchPress1 = require('../assets/barbell-bench-press-1.png');
// ... continue for all images
```

### 5. Test the App
Run the app to ensure all images display correctly:

```bash
npm start
```

## Image Specifications

- **Avatar Images**: 60x60 pixels, circular crop
- **Full Images**: Horizontal alignment, showing exercise progression
- **Format**: PNG with transparent background
- **Style**: Consistent with deadlift example images
