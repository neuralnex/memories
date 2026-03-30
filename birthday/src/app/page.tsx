"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const photoGroups = [
  {
    photos: ["IMG_5794.jpeg", "IMG_5795.jpeg"],
    title: "How It Started 😄",
    message: "The beginning of an awesome friendship!",
  },
  {
    photos: ["IMG_5847.jpeg", "IMG_5848.jpeg", "IMG_5849.jpeg"],
    title: "Good Times Only 🤘",
    message: "Nobody does fun like we do, honestly.",
  },
  {
    photos: [
      "IMG_5860.jpeg",
      "IMG_5861.jpeg",
      "IMG_5862.jpeg",
      "IMG_5863.jpeg",
      "IMG_5864.jpeg",
    ],
    title: "Core Memories Unlocked 🧠✨",
    message: "If these were a movie, we'd win Best Picture.",
  },
  {
    photos: ["IMG_5919.jpeg", "IMG_5920.jpeg", "IMG_5922.jpeg", "IMG_5923.jpeg"],
    title: "Recent Shenanigans 🫶",
    message: "Still making the best memories to this day.",
  },
];

const videos = [
  "5e8e2492-33f0-48f6-9f95-3e88cf9d0db6.MP4",
  "9304cb9e-9795-455d-8367-fe4a8da9d9a4.MP4",
  "VIDEO-2026-01-16-14-16-33.MP4",
  "VIDEO-2026-01-16-14-16-39.MP4",
  "VIDEO-2026-01-16-14-16-47.MP4",
];

const allPhotos = photoGroups.flatMap((g) => g.photos);

// stages: 0=envelope, 1=music, 2=intro, 3-6=photo groups, 7=videos, 8=finale
const FINALE_STAGE = 8;
const VIDEO_STAGE = 7;
const TOTAL_STAGES = FINALE_STAGE + 1;

function FloatingEmojis() {
  const items = [
    "🎉", "✨", "🌟", "💛", "🦋", "🌸", "🎈", "⭐",
    "🎊", "💫", "🌻", "🤗", "🎉", "✨", "🌟", "💛",
    "🦋", "🌸", "🎈", "⭐",
  ];

  const [emojis, setEmojis] = useState<
    { id: number; emoji: string; left: number; dur: number; delay: number; size: number }[]
  >([]);

  useEffect(() => {
    setEmojis(
      items.map((emoji, i) => ({
        id: i,
        emoji,
        left: Math.random() * 100,
        dur: 10 + Math.random() * 15,
        delay: Math.random() * 12,
        size: 0.6 + Math.random() * 0.9,
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {emojis.map((h) => (
        <span
          key={h.id}
          className="absolute animate-float-up"
          style={{
            left: `${h.left}%`,
            bottom: "-5%",
            fontSize: `${h.size}rem`,
            animationDuration: `${h.dur}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}

function Sparkles() {
  const [dots, setDots] = useState<
    { id: number; left: number; top: number; dur: number; delay: number }[]
  >([]);

  useEffect(() => {
    setDots(
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        dur: 2 + Math.random() * 3,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {dots.map((d) => (
        <div
          key={d.id}
          className="absolute w-1 h-1 bg-amber-300 rounded-full animate-sparkle"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function Confetti() {
  const colors = [
    "#ec4899", "#f59e0b", "#a855f7", "#ef4444", "#3b82f6",
    "#10b981", "#f472b6", "#fbbf24", "#c084fc", "#fb7185",
  ];

  const [pieces, setPieces] = useState<
    { id: number; left: number; color: string; dur: number; delay: number; size: number; shape: string }[]
  >([]);

  useEffect(() => {
    setPieces(
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: colors[i % colors.length],
        dur: 2.5 + Math.random() * 3,
        delay: Math.random() * 2,
        size: 5 + Math.random() * 8,
        shape: Math.random() > 0.5 ? "50%" : "2px",
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute animate-confetti"
          style={{
            left: `${p.left}%`,
            top: "-2%",
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: p.shape,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  if (current === 0) return null;
  const pct = (current / (total - 1)) * 100;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 h-1 bg-purple-900/50">
      <div
        className="h-full bg-gradient-to-r from-amber-400 to-pink-500 transition-all duration-700 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function BirthdayPage() {
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [revealedPhotos, setRevealedPhotos] = useState<Set<string>>(new Set());
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const goToStage = useCallback((next: number) => {
    setVisible(false);
    setTimeout(() => {
      setStage(next);
      setRevealedPhotos(new Set());
      setPlayingVideo(null);
      setVisible(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 600);
  }, []);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.6;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const revealPhoto = (photo: string) => {
    setRevealedPhotos((prev) => new Set(prev).add(photo));
  };

  const toggleVideo = (vid: string) => {
    const el = videoRefs.current[vid];
    if (!el) return;

    if (playingVideo === vid) {
      el.pause();
      setPlayingVideo(null);
      if (audioRef.current && isPlaying) audioRef.current.volume = 0.6;
    } else {
      // pause any other playing video
      if (playingVideo && videoRefs.current[playingVideo]) {
        videoRefs.current[playingVideo]!.pause();
      }
      // duck the background music
      if (audioRef.current) audioRef.current.volume = 0.15;
      el.play().catch(() => {});
      setPlayingVideo(vid);
    }
  };

  const onVideoEnded = (vid: string) => {
    if (playingVideo === vid) {
      setPlayingVideo(null);
      if (audioRef.current && isPlaying) audioRef.current.volume = 0.6;
    }
  };

  const groupIdx = stage - 3;
  const group =
    groupIdx >= 0 && groupIdx < photoGroups.length
      ? photoGroups[groupIdx]
      : null;
  const allRevealed = group
    ? group.photos.every((p) => revealedPhotos.has(p))
    : false;

  return (
    <main className="min-h-[100dvh] bg-romance relative overflow-hidden">
      <audio
        ref={audioRef}
        src="/mem/Hear You Speak (feat. Tamzene)_spotdown.org.mp3"
        loop
        preload="auto"
      />

      <FloatingEmojis />
      <Sparkles />
      <ProgressBar current={stage} total={TOTAL_STAGES} />

      {/* music player bar */}
      {stage >= 2 && (
        <div className="fixed top-0 left-0 right-0 z-40 music-bar px-4 py-2.5 flex items-center justify-between animate-fade-in safe-top">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`text-base shrink-0 ${isPlaying ? "animate-heart-beat" : ""}`}>
              🎵
            </span>
            <span className="text-pink-100 text-xs font-medium truncate">
              Hear You Speak
            </span>
            <span className="text-pink-300/50 text-[10px] shrink-0">
              {isPlaying ? "Playing" : "Paused"}
            </span>
          </div>
          <button
            onClick={toggleMusic}
            className="w-8 h-8 shrink-0 rounded-full bg-white/10 active:bg-white/20 flex items-center justify-center transition-all text-sm"
          >
            {isPlaying ? "⏸️" : "▶️"}
          </button>
        </div>
      )}

      {/* lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 animate-fade-in cursor-pointer"
          onClick={() => setLightboxPhoto(null)}
        >
          <div className="relative w-full max-w-lg animate-bounce-in">
            <img
              src={`/mem/${lightboxPhoto}`}
              alt="Memory"
              className="w-full max-h-[80dvh] object-contain rounded-2xl shadow-2xl"
            />
            <p className="text-center text-pink-300/60 text-xs mt-3">
              Tap anywhere to close ✨
            </p>
          </div>
        </div>
      )}

      {/* main content */}
      <div
        className={`relative z-10 min-h-[100dvh] flex items-center justify-center stage-transition ${
          visible ? "stage-visible" : "stage-hidden"
        }`}
      >
        {/* STAGE 0: envelope */}
        {stage === 0 && (
          <div
            className="text-center px-6 py-12 cursor-pointer select-none w-full max-w-sm mx-auto"
            onClick={() => goToStage(1)}
          >
            <div className="mb-3 animate-fade-in-up">
              <span className="text-amber-400/50 text-xs tracking-widest uppercase">
                a special delivery for you
              </span>
            </div>
            <div className="text-[5.5rem] mb-5 animate-envelope-wiggle cursor-pointer active:scale-110 transition-transform drop-shadow-2xl">
              🎁
            </div>
            <h1 className="font-dancing text-3xl text-pink-200 mb-4 animate-text-glow leading-snug">
              Hey You! Something&apos;s Waiting...
            </h1>
            <p
              className="text-pink-300/60 text-base animate-fade-in-up mt-4"
              style={{ animationDelay: "0.4s" }}
            >
              Tap to open 👆
            </p>
            <div
              className="mt-6 flex justify-center gap-2.5 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              {["🎉", "✨", "🥳", "✨", "🎉"].map((e, i) => (
                <span
                  key={i}
                  className="text-xl animate-gentle-float"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* STAGE 1: soundtrack */}
        {stage === 1 && (
          <div className="text-center px-6 py-12 max-w-sm mx-auto w-full">
            <p className="text-pink-400/70 text-sm mb-2 animate-fade-in-up tracking-wide">
              Okay wait... before anything 🤫
            </p>
            <h2
              className="font-dancing text-3xl text-pink-100 mb-2 animate-fade-in-up leading-snug"
              style={{ animationDelay: "0.3s" }}
            >
              Every Great Friendship
            </h2>
            <h2
              className="font-dancing text-3xl text-pink-100 mb-7 animate-fade-in-up leading-snug"
              style={{ animationDelay: "0.5s" }}
            >
              Needs a Vibe 🎵
            </h2>

            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              {!isPlaying ? (
                <div>
                  <button
                    onClick={playMusic}
                    className="btn-magic animate-pulse-glow text-base"
                  >
                    🎶 Play the Vibe
                  </button>
                  <p className="text-pink-400/40 text-xs mt-3">
                    Trust me on this one 😌
                  </p>
                </div>
              ) : (
                <div className="animate-fade-in">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 animate-vinyl-spin flex items-center justify-center shadow-lg shadow-pink-500/20">
                    <div className="w-7 h-7 bg-pink-950 rounded-full border-2 border-amber-400/30" />
                  </div>
                  <p className="text-pink-200 mb-1 italic font-light text-base">
                    &quot;Hear You Speak&quot;
                  </p>
                  <p className="text-pink-300/50 text-xs mb-7">
                    Now vibing... 🎧
                  </p>
                  <button onClick={() => goToStage(2)} className="btn-magic">
                    Let&apos;s Go 🤩
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STAGE 2: memory lane intro */}
        {stage === 2 && (
          <div className="text-center px-6 py-12 max-w-sm mx-auto w-full">
            <div className="text-6xl mb-5 animate-bounce-in">🤗</div>
            <h2
              className="font-dancing text-3xl text-pink-100 mb-3 animate-fade-in-up leading-snug"
              style={{ animationDelay: "0.2s" }}
            >
              Time for a Trip Down Memory Lane
            </h2>
            <p
              className="text-pink-300/70 text-sm mb-3 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              I put together our best moments because what are friends for? 😄
            </p>
            <p
              className="text-pink-400/50 text-xs mb-8 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              Tap each hidden photo to reveal the memory ✨
            </p>

            <div
              className="flex justify-center gap-5 mb-8 animate-fade-in-up"
              style={{ animationDelay: "0.7s" }}
            >
              <div className="text-center">
                <div className="text-2xl mb-1">📸</div>
                <div className="text-pink-300/50 text-[10px]">14 Photos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">🎬</div>
                <div className="text-pink-300/50 text-[10px]">5 Videos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">🎁</div>
                <div className="text-pink-300/50 text-[10px]">1 Surprise</div>
              </div>
            </div>

            <button
              onClick={() => goToStage(3)}
              className="btn-magic animate-fade-in-up"
              style={{ animationDelay: "0.9s" }}
            >
              Come On, Let&apos;s Go →
            </button>
          </div>
        )}

        {/* STAGES 3-6: photo groups */}
        {group && (
          <div className="text-center px-3 pt-16 pb-8 max-w-lg mx-auto w-full">
            <div className="mb-1.5 animate-fade-in-up">
              <span className="text-pink-400/40 text-[10px] tracking-[0.25em] uppercase">
                Chapter {groupIdx + 1} of {photoGroups.length}
              </span>
            </div>
            <h2
              className="font-dancing text-2xl sm:text-3xl text-pink-100 mb-2 animate-fade-in-up leading-snug"
              style={{ animationDelay: "0.15s" }}
            >
              {group.title}
            </h2>
            <p
              className="text-pink-300/60 text-sm mb-6 max-w-xs mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              {group.message}
            </p>

            <div
              className={`grid gap-2.5 mb-6 mx-auto ${
                group.photos.length <= 2
                  ? "grid-cols-1 max-w-xs"
                  : "grid-cols-2 max-w-sm"
              }`}
            >
              {group.photos.map((photo, i) => {
                const isRevealed = revealedPhotos.has(photo);
                return (
                  <div
                    key={photo}
                    className={`animate-fade-in-up ${
                      group.photos.length % 2 === 1 && i === group.photos.length - 1
                        ? "col-span-2 max-w-[60%] mx-auto"
                        : ""
                    }`}
                    style={{ animationDelay: `${0.4 + i * 0.1}s` }}
                  >
                    {isRevealed ? (
                      <div
                        className="photo-frame cursor-pointer animate-photo-reveal"
                        onClick={() => setLightboxPhoto(photo)}
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={`/mem/${photo}`}
                            alt="Our memory"
                            className="w-full h-full object-cover active:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => revealPhoto(photo)}
                        className="hidden-photo aspect-[4/3] rounded-2xl cursor-pointer flex flex-col items-center justify-center gap-1.5 select-none active:scale-95 transition-transform"
                      >
                        <span className="text-3xl animate-gentle-float">
                          🔮
                        </span>
                        <span className="text-pink-300/70 text-xs">
                          Tap to reveal
                        </span>
                        <span className="text-pink-400/40 text-[10px]">
                          Memory #{i + 1}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mb-5 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              <div className="inline-flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                <span className="text-sm">⭐</span>
                <span className="text-pink-200/80 text-xs">
                  {revealedPhotos.size} / {group.photos.length} memories revealed
                </span>
              </div>
            </div>

            {allRevealed && (
              <div className="animate-bounce-in">
                <button
                  onClick={() => goToStage(stage + 1)}
                  className="btn-magic text-sm"
                >
                  {stage < 6 ? "Next Chapter →" : "Now Check the Videos 🎬"}
                </button>
                {stage < 6 && (
                  <p className="text-pink-400/40 text-xs mt-2.5">
                    {photoGroups.length - groupIdx - 1} more{" "}
                    {photoGroups.length - groupIdx - 1 === 1
                      ? "chapter"
                      : "chapters"}{" "}
                    left ✨
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* STAGE 7: videos */}
        {stage === VIDEO_STAGE && (
          <div className="text-center px-3 pt-16 pb-8 max-w-lg mx-auto w-full">
            <div className="text-5xl mb-4 animate-bounce-in">🎬</div>
            <h2
              className="font-dancing text-2xl sm:text-3xl text-pink-100 mb-2 animate-fade-in-up leading-snug"
              style={{ animationDelay: "0.15s" }}
            >
              The Moving Pictures 🍿
            </h2>
            <p
              className="text-pink-300/60 text-sm mb-6 max-w-xs mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              Photos are cool but these hit different. Tap to play!
            </p>

            <div className="flex flex-col gap-4 max-w-sm mx-auto mb-8">
              {videos.map((vid, i) => (
                <div
                  key={vid}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${0.4 + i * 0.12}s` }}
                >
                  <div
                    className="relative rounded-2xl overflow-hidden border-2 border-pink-500/20 cursor-pointer active:scale-[0.98] transition-transform"
                    onClick={() => toggleVideo(vid)}
                  >
                    <video
                      ref={(el) => { videoRefs.current[vid] = el; }}
                      src={`/mem/${vid}`}
                      className="w-full aspect-video object-cover bg-black"
                      playsInline
                      preload="metadata"
                      onEnded={() => onVideoEnded(vid)}
                    />
                    {playingVideo !== vid && (
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                          <span className="text-2xl ml-0.5">▶️</span>
                        </div>
                      </div>
                    )}
                    {playingVideo === vid && (
                      <div className="absolute top-2 right-2 bg-pink-500/80 text-white text-[10px] px-2 py-0.5 rounded-full">
                        Now playing
                      </div>
                    )}
                  </div>
                  <p className="text-pink-400/40 text-[10px] mt-1.5">
                    Clip {i + 1} of {videos.length}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => goToStage(FINALE_STAGE)}
              className="btn-magic text-sm animate-fade-in-up"
              style={{ animationDelay: "1.2s" }}
            >
              See Your Surprise 🎁
            </button>
          </div>
        )}

        {/* STAGE 8: finale */}
        {stage === FINALE_STAGE && (
          <>
            <Confetti />
            <div className="text-center px-5 pt-10 pb-16 max-w-lg mx-auto w-full">
              <div className="text-[5rem] mb-3 animate-bounce-in">🎂</div>

              <h1
                className="font-dancing text-4xl sm:text-5xl birthday-title mb-4 animate-fade-in-up leading-tight"
                style={{ animationDelay: "0.3s" }}
              >
                Happy Birthday!!
              </h1>

              <div
                className="flex flex-wrap justify-center gap-2 text-2xl mb-6 animate-fade-in-up"
                style={{ animationDelay: "0.5s" }}
              >
                {["🥳", "🎉", "🎊", "🎈", "🥂", "🤗", "🎁", "🎊"].map(
                  (e, i) => (
                    <span
                      key={i}
                      className="animate-gentle-float"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    >
                      {e}
                    </span>
                  )
                )}
              </div>

              <div
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-8 mb-8 border border-pink-500/10 text-left animate-fade-in-up"
                style={{ animationDelay: "0.7s" }}
              >
                <p className="text-pink-100 text-base leading-relaxed mb-4">
                  Yooo, it&apos;s YOUR day!! 🥳🎉
                </p>
                <p className="text-pink-200/80 text-sm leading-relaxed mb-4">
                  I just wanna say, having you as a friend is genuinely one of
                  the best things ever. Like, every single photo and video here?
                  That&apos;s US being absolute legends. The laughs, the chaos,
                  the random deep talks, all of it.
                </p>
                <p className="text-pink-200/80 text-sm leading-relaxed mb-4">
                  You&apos;re the kind of friend people are lucky to have even once
                  in their life, and I don&apos;t take that for granted. Thank you
                  for being you, for showing up, for being real, for always
                  making things better just by being there. 🌟
                </p>
                <p className="text-pink-200/80 text-sm leading-relaxed mb-4">
                  I hope this year brings you everything you deserve (which is a
                  LOT, by the way). More wins, more adventures, more of the good
                  stuff.
                </p>
                <p className="font-dancing text-xl sm:text-2xl text-amber-200/90 mt-5 text-center">
                  Here&apos;s to more memories, more laughs, and more us 🥂
                </p>
                <p className="text-2xl mt-3 text-center">🤗💛🤗</p>
                <p className="text-pink-300/60 text-sm mt-3 text-center italic">
                  Your friend, always 💛
                </p>
              </div>

              <div
                className="animate-fade-in-up"
                style={{ animationDelay: "1.2s" }}
              >
                <p className="text-pink-400/50 text-xs mb-3 tracking-wide">
                  Our Memory Wall 📸
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                  {allPhotos.map((photo, i) => (
                    <div
                      key={photo}
                      className="aspect-square overflow-hidden rounded-lg cursor-pointer animate-fade-in"
                      style={{ animationDelay: `${1.4 + i * 0.06}s` }}
                      onClick={() => setLightboxPhoto(photo)}
                    >
                      <img
                        src={`/mem/${photo}`}
                        alt="Memory"
                        className="w-full h-full object-cover opacity-80 active:opacity-100 hover:opacity-100 active:scale-110 hover:scale-110 transition-all duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-10 animate-fade-in-up"
                style={{ animationDelay: "2.2s" }}
              >
                <button
                  onClick={() => goToStage(0)}
                  className="bg-white/5 active:bg-white/10 hover:bg-white/10 text-pink-300/80 px-5 py-2.5 rounded-full text-xs transition-all border border-pink-500/10"
                >
                  🎁 Experience it again
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
