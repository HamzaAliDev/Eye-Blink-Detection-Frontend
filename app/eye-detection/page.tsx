"use client";

import { useEffect, useRef, useState } from "react";

export default function EyeBlinkWebSocket() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<number | null>(null);

  const [status, setStatus] = useState("Waiting...");
  const [blink, setBlink] = useState(false);
  const [blinkCount, setBlinkCount] = useState(0);
  const [streaming, setStreaming] = useState(false);

  useEffect(() => {
    return () => stopStreaming(); // cleanup on unmount
  }, []);

  // -----------------------------
  // WebSocket connection
  // -----------------------------
  const connectWebSocket = () => {
    socketRef.current = new WebSocket("ws://localhost:8000/ws/detect");

    socketRef.current.onopen = () => console.log("WebSocket connected");

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setStatus(data.status);
      setBlink(data.blink_detected ?? false);
      setBlinkCount(data.total_blinks ?? 0);
    };

    socketRef.current.onerror = (err) =>
      console.error("WebSocket error:", err);
  };

  // -----------------------------
  // Camera streaming
  // -----------------------------
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      intervalRef.current = window.setInterval(sendFrame, 200); // browser-safe
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (videoRef.current) videoRef.current.pause();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const sendFrame = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataURL = canvas.toDataURL("image/jpeg");

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(dataURL);
    }
  };

  // -----------------------------
  // Start / Stop streaming
  // -----------------------------
  const startStreaming = () => {
    connectWebSocket();
    startCamera();
    setStreaming(true);
  };

  const stopStreaming = () => {
    stopCamera();
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.close();
    }
    socketRef.current = null;
    setStreaming(false);
    setStatus("Waiting...");
    setBlink(false);
    setBlinkCount(0);
  };

  const toggleStreaming = () => {
    streaming ? stopStreaming() : startStreaming();
  };

  // -----------------------------
  // Render UI
  // -----------------------------
  return (
    <div className="flex flex-col items-center mt-10 px-4">
      <h1 className="text-4xl font-bold mb-6 text-blue-600">
        Real-time Eye Blink Detection 👁️
      </h1>

      {/* Video Stream */}
      <video
        ref={videoRef}
        width={480}
        height={360}
        className="rounded-xl shadow-xl border-2 border-gray-300"
      />

      {/* Hidden Canvas */}
      <canvas ref={canvasRef} width={480} height={360} className="hidden" />

      {/* Start/Stop Button */}
      <button
        onClick={toggleStreaming}
        className={`mt-6 px-6 py-3 rounded-xl font-semibold shadow-lg ${
          streaming ? "bg-red-600 text-white" : "bg-green-600 text-white"
        }`}
      >
        {streaming ? "Stop Streaming" : "Start Streaming"}
      </button>

      {/* Status UI Card */}
      <div className="mt-6 p-5 rounded-xl shadow-lg border bg-white w-80 text-center">
        <p className="text-xl font-semibold">
          Status:{" "}
          <span
            className={
              status === "live"
                ? "text-green-600"
                : status === "spoof"
                ? "text-red-600"
                : "text-gray-600"
            }
          >
            {status.toUpperCase()}
          </span>
        </p>

        <p className="text-lg mt-3">
          Blink:{" "}
          <span className={blink ? "text-green-700" : "text-red-600"}>
            {blink ? "Yes 👁" : "No"}
          </span>
        </p>

        <p className="text-lg mt-2">
          Total Blinks:{" "}
          <span className="font-bold text-blue-700">{blinkCount}</span>
        </p>
      </div>
    </div>
  );
}
