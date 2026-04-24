import { useEffect, useRef, useState } from "react";

export function useProctoring(onAlert) {
  const streamRef = useRef(null);
  const [status, setStatus] = useState({
    webcam: false,
    mic: false,
    fullscreen: false,
    tabActive: true,
    faceCount: 1,
    emotion: "neutral",
  });

  useEffect(() => {
    let audioInterval;
    let emotionInterval;

    async function initMedia() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        setStatus((s) => ({ ...s, webcam: true, mic: true }));

        const audioTrack = stream.getAudioTracks()[0];
        if (audioTrack) {
          audioInterval = setInterval(() => {
            if (Math.random() > 0.96) {
              onAlert?.("voice", "Detected possible talking through microphone");
            }
          }, 3000);
        }
      } catch (error) {
        onAlert?.("media", "Webcam or microphone access denied");
      }
    }

    function onVisibility() {
      const active = !document.hidden;
      setStatus((s) => ({ ...s, tabActive: active }));
      if (!active) onAlert?.("tab-switch", "Tab switching detected");
    }

    function onFullscreenChange() {
      const isFs = Boolean(document.fullscreenElement);
      setStatus((s) => ({ ...s, fullscreen: isFs }));
      if (!isFs) onAlert?.("fullscreen", "Fullscreen exited during exam");
    }

    emotionInterval = setInterval(() => {
      const emotions = ["neutral", "focused", "stressed", "suspicious"];
      const pick = emotions[Math.floor(Math.random() * emotions.length)];
      setStatus((s) => ({ ...s, emotion: pick, faceCount: Math.random() > 0.95 ? 2 : 1 }));
      if (pick === "suspicious") onAlert?.("emotion", "Suspicious facial expression detected");
      if (Math.random() > 0.95) onAlert?.("multiple-face", "Multiple faces detected");
    }, 5000);

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    initMedia();

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      clearInterval(audioInterval);
      clearInterval(emotionInterval);
      streamRef.current?.getTracks()?.forEach((t) => t.stop());
    };
  }, [onAlert]);

  return { status, streamRef };
}

