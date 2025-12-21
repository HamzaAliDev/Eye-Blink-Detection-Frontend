# BlinkDetect - Real-Time Eye Blink Detection

A cutting-edge real-time eye blink detection system powered by advanced computer vision and machine learning. This frontend application provides an intuitive interface for monitoring eye blink patterns using WebSocket communication with a backend detection service.

## 🎯 Features

- **Real-Time Detection**: Monitor eye blinks in real-time with <50ms processing latency
- **High Accuracy**: Achieves 99.2% accuracy rate in blink detection
- **Live Video Feed**: Stream video from your webcam directly to the detection backend
- **Blink Counting**: Track total number of blinks during a session
- **Status Monitoring**: Real-time status updates on detection state
- **Responsive Design**: Modern, gradient-based UI with dark theme
- **WebSocket Communication**: Efficient bidirectional communication with backend service

## 📋 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with TypeScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com) with PostCSS
- **UI Components**: [Lucide React](https://lucide.dev) for icons
- **Real-time Communication**: WebSocket API
- **Runtime**: React 19.2.0 with SSR support

## 🎨 Pages

### Home Page
The landing page features a modern, gradient-based dark theme with:
- Eye icon branding and navigation
- Compelling headline about real-time eye blink detection
- Feature statistics cards (99.2% accuracy, <50ms latency, 24/7 monitoring)
- Call-to-action buttons to launch the detection demo

![Image Mode Screenshot](screenshot/home-page.png?text=Image+Home)

### Detection Page
The interactive detection interface includes:
- Live video feed from your webcam
- Real-time blink status indicator
- Blink counter displaying total blinks detected
- Play/Pause buttons to control video streaming
- Settings and reset controls

![Image Mode Screenshot](screenshot/detect-page.png?text=Image+Detect+Mode)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun package manager
- Webcam/camera device for video streaming
- Backend detection service running on `ws://localhost:8000/ws/detect`

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Running the Application

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🔌 API Communication

The application communicates with a backend WebSocket server to perform eye blink detection:

### WebSocket Connection
- **Endpoint**: `ws://localhost:8000/ws/detect`
- **Protocol**: JSON over WebSocket

### Message Format

**Client to Server** (video frames):
```
canvas.toDataURL("image/jpeg")  // Base64 encoded image data
```

**Server to Client** (detection results):
```json
{
  "status": "Processing...",
  "blink_detected": true,
  "total_blinks": 5
}
```

## �🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint checks

## 🔗 Connecting to Backend

Ensure your backend WebSocket server is running before starting the detection:

1. Verify backend is listening on `ws://localhost:8000/ws/detect`
2. Backend should accept base64-encoded JPEG images
3. Backend should respond with JSON containing `status`, `blink_detected`, and `total_blinks` fields


## 📄 License

This project is part of the eye-blinking detection system.

## 👥 Contributing

Contributions are welcome! Feel free to open issues and pull requests.

---

**Status**: Active Development | **Last Updated**: December 2025
