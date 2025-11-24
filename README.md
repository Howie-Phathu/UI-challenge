# HALODEK Chat - React Native UI Challenge

This is a React Native implementation of the HALODEK chat interface, created as part of the React Native Lesson 2 curriculum focusing on design implementation, styling, and screen responsiveness.

## 📱 Features

- **Clean Chat Interface**: Modern, clean design with orange accent colors
- **Tab Navigation**: Chat, Status, and Calls tabs with active state indication
- **Chat List**: Scrollable list of conversations with:
  - Profile avatars
  - Contact names
  - Last message previews
  - Timestamps
  - Unread message badges
  - Read status indicators
  - Typing indicators
- **Floating Action Button**: Quick access to create new chats
- **Responsive Design**: Optimized for different mobile screen sizes
- **Reusable Components**: Well-structured, maintainable component architecture

## 🏗️ Project Structure

```
task-one/
├── App.tsx                 # Main application component
├── components/             # Reusable UI components
│   ├── Header.tsx         # App header with title and icons
│   ├── TabBar.tsx         # Navigation tabs component
│   ├── ChatItem.tsx       # Individual chat list item
│   └── FloatingActionButton.tsx  # FAB component
├── data/
│   └── chatData.ts        # Sample chat data
├── types/
│   └── index.ts           # TypeScript type definitions
├── package.json
├── tsconfig.json
├── app.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (will be installed automatically)
- Android Studio (for Android development) or Xcode (for iOS development)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd task-one
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   yarn start
   ```

4. **Run on your device:**
   - **Android**: Press `a` in the terminal or scan the QR code with Expo Go
   - **iOS**: Press `i` in the terminal or scan the QR code with Expo Go
   - **Web**: Press `w` in the terminal

## 📦 Building the Application

### For Android (APK)

1. **Install EAS CLI (if not already installed):**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Configure the build:**
   ```bash
   eas build:configure
   ```

4. **Build the APK:**
   ```bash
   eas build --platform android --profile preview
   ```

   This will create a preview APK that you can download and install.

### For iOS (IPA)

1. **Build for iOS:**
   ```bash
   eas build --platform ios --profile preview
   ```

### Alternative: Local Build

If you prefer to build locally:

1. **Install Expo CLI globally:**
   ```bash
   npm install -g expo-cli
   ```

2. **Build locally:**
   ```bash
   expo build:android
   ```
   or
   ```bash
   expo build:ios
   ```

## 📤 Uploading to Google Drive

After building the application:

1. **Download the APK/IPA** from the Expo build dashboard or local build output
2. **Upload to Google Drive**
3. **Get the shareable link** (make sure sharing permissions are set appropriately)
4. **Add the link to this README** (see below)

## 🔗 Build Download Link

**Google Drive Link:** [Download the build here](https://drive.google.com/file/d/1DrBxYKAqwPt3liznpaAWCWx5btopY6Xq/view?usp=sharing)

Direct link: `https://drive.google.com/file/d/1DrBxYKAqwPt3liznpaAWCWx5btopY6Xq/view?usp=sharing`

## 🎨 Design Implementation

The UI has been implemented to match the provided design with:

- **Color Scheme:**
  - Primary Orange: `#FF6B35`
  - Light Orange/Peach: `#FFB89A`
  - Background: `#FFFFFF`
  - Text: `#000000`, `#666666`, `#999999`

- **Typography:**
  - Header Title: 28px, Bold
  - Tab Text: 15px, Medium/Regular
  - Chat Name: 16px, Semi-bold
  - Message Text: 14px, Regular
  - Timestamp: 12px, Regular

- **Components:**
  - All components are reusable and follow React Native best practices
  - Proper TypeScript typing for type safety
  - Responsive design using Flexbox and Dimensions API

## 🧪 Testing

The application has been tested for:

- ✅ Proper rendering on different screen sizes
- ✅ Scrollable chat list
- ✅ Tab navigation functionality
- ✅ Component reusability
- ✅ Responsive layout
- ✅ Touch interactions

## 📝 Notes

- The app uses emoji avatars as placeholders. In a production app, you would use actual image URLs or local image assets.
- Sample chat data is provided in `data/chatData.ts`. Replace with real data from an API in production.
- The app is built with Expo for easier development and deployment.

## 🛠️ Technologies Used

- **React Native** - Mobile framework
- **TypeScript** - Type safety
- **Expo** - Development platform
- **React Native StyleSheet** - Styling

## 👤 Author

Created as part of the React Native curriculum - Task One

## 📄 License

This project is created for educational purposes.

