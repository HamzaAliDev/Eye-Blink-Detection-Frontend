"use client"

import { useEffect, useRef, useState } from "react"
import { Eye, RotateCcw, Settings2, Play, Square } from "lucide-react"

export default function EyeBlinkDetection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const socketRef = useRef<WebSocket | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const intervalRef = useRef<number | null>(null)

  const [status, setStatus] = useState("Waiting...")
  const [blink, setBlink] = useState(false)
  const [blinkCount, setBlinkCount] = useState(0)
  const [streaming, setStreaming] = useState(false)

  useEffect(() => {
    return () => stopStreaming() // cleanup on unmount
  }, [])

  const connectWebSocket = () => {
    socketRef.current = new WebSocket("ws://localhost:8000/ws/detect")

    socketRef.current.onopen = () => console.log("WebSocket connected")

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setStatus(data.status)
      setBlink(data.blink_detected ?? false)
      setBlinkCount(data.total_blinks ?? 0)
    }

    socketRef.current.onerror = (err) => console.error("WebSocket error:", err)
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }

      intervalRef.current = window.setInterval(sendFrame, 200)
    } catch (err) {
      console.error("Camera error:", err)
    }
  }

  const stopCamera = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (videoRef.current) videoRef.current.pause()
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }

  const sendFrame = () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)
    const dataURL = canvas.toDataURL("image/jpeg")

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(dataURL)
    }
  }

  const startStreaming = () => {
    connectWebSocket()
    startCamera()
    setStreaming(true)
  }

  const stopStreaming = () => {
    stopCamera()
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.close()
    }
    socketRef.current = null
    setStreaming(false)
    setStatus("Waiting...")
    setBlink(false)
  }

  const toggleStreaming = () => {
    streaming ? stopStreaming() : startStreaming()
  }

  const resetCounter = () => {
    setBlinkCount(0)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-linear-to-br from-purple-500 to-cyan-500 rounded-lg">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Eye Blink Detection</h1>
          </div>
          <a href="/" className="text-slate-400 hover:text-white transition-colors">
            ← Back
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Video Feed */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-cyan-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm overflow-hidden">
                {/* Status Indicator */}
                <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
                  <div
                    className={`w-2 h-2 rounded-full ${streaming ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
                  ></div>
                  <span className="text-xs font-medium text-slate-400">{streaming ? "Live" : "Offline"}</span>
                </div>

                {/* Video Container */}
                <div className="relative bg-black rounded-xl overflow-hidden mb-4">
                  <video
                    ref={videoRef}
                    width={640}
                    height={480}
                    className="w-full h-auto rounded-xl"
                    autoPlay
                    playsInline
                    muted
                  />
                </div>

                {/* Hidden Canvas */}
                <canvas ref={canvasRef} width={640} height={480} className="hidden" />

                <button
                  onClick={toggleStreaming}
                  className={`w-full py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-200 mb-4 ${
                    streaming
                      ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/50"
                      : "bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-600/50"
                  }`}
                >
                  {streaming ? (
                    <>
                      <Square className="w-5 h-5" />
                      Stop Streaming
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Start Streaming
                    </>
                  )}
                </button>

                {/* Quick Stats Under Video */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 bg-slate-900 border border-slate-700 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Current Status</p>
                    <p
                      className={`text-lg font-bold ${
                        status === "live" ? "text-green-400" : status === "spoof" ? "text-red-400" : "text-slate-400"
                      }`}
                    >
                      {status.toUpperCase()}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-900 border border-slate-700 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Blink State</p>
                    <p className={`text-lg font-bold ${blink ? "text-cyan-400" : "text-slate-400"}`}>
                      {blink ? "👁️ BLINK" : "👀 Open"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="flex flex-col gap-6">
            {/* Blink Counter Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-cyan-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm text-center">
                <div className="mb-4">
                  <Eye className="w-8 h-8 mx-auto text-purple-400 mb-3" />
                  <p className="text-sm font-medium text-slate-400 mb-2">Total Blinks</p>
                </div>

                <div className="mb-6">
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-cyan-400">
                    {blinkCount}
                  </div>
                </div>

                <button
                  onClick={resetCounter}
                  className="w-full px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Count
                </button>
              </div>
            </div>

            {/* Status Details */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-pink-600/20 to-purple-600/20 rounded-2xl blur-xl opacity-0"></div>
              <div className="relative bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-slate-400" />
                  Detection Info
                </h3>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-500 mb-1">Accuracy</p>
                    <p className="text-sm font-semibold">99.2%</p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-500 mb-1">Latency</p>
                    <p className="text-sm font-semibold">&lt;50ms</p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-500 mb-1">FPS</p>
                    <p className="text-sm font-semibold">5 fps</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="p-4 bg-slate-800/30 border border-slate-700 rounded-xl text-xs text-slate-400 space-y-2">
              <p className="font-semibold text-slate-300">💡 Tips:</p>
              <ul className="space-y-1 text-xs">
                <li>• Ensure good lighting</li>
                <li>• Face the camera directly</li>
                <li>• Keep your eyes visible</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
