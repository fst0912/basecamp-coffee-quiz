"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

type PersonalityKey = "bold" | "zen" | "social" | "owl";

const personalities: Record<PersonalityKey, {
  name: string;
  coffee: string;
  tagline: string;
  emoji: string;
  description: string;
  color: string;
}> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "Du lebst für Intensität",
    emoji: "🔥",
    description: "Kein Zögern, kein Zurück. Du weißt was du willst – und du willst es jetzt. Doppelt.",
    color: "#C0392B",
  },
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simpel. Klar. Perfekt.",
    emoji: "🍃",
    description: "Weniger ist mehr. Du erkennst Qualität ohne Ablenkung – und genießt jeden Schluck bewusst.",
    color: "#27AE60",
  },
  social: {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Kaffee ist besser in Gesellschaft",
    emoji: "☕",
    description: "Kaffee ist für dich kein Getränk – es ist ein Ritual mit Menschen, die du liebst.",
    color: "#8E44AD",
  },
  owl: {
    name: "Night Owl",
    coffee: "Red Eye",
    tagline: "Schlaf ist optional",
    emoji: "🌙",
    description: "Wenn die Welt schläft, bist du am lebendigsten. Koffein ist kein Luxus – es ist Treibstoff.",
    color: "#2C3E50",
  },
};

const questions = [
  {
    text: "Es ist Freitagabend. Was machst du?",
    answers: [
      { text: "Spontan ein Abenteuer planen", emoji: "🏔️", key: "bold" as PersonalityKey },
      { text: "Allein, Stille, vielleicht meditieren", emoji: "🧘", key: "zen" as PersonalityKey },
      { text: "Freunde anrufen – je mehr, desto besser", emoji: "🎉", key: "social" as PersonalityKey },
      { text: "Nacht durchmachen, natürlich", emoji: "🌙", key: "owl" as PersonalityKey },
    ],
  },
  {
    text: "Welcher Harry-Potter-Charakter bist du?",
    answers: [
      { text: "Harry – immer mittendrin", emoji: "⚡", key: "bold" as PersonalityKey },
      { text: "Hermine – ruhig, fokussiert, präzise", emoji: "📖", key: "zen" as PersonalityKey },
      { text: "Ron – loyaler Freund, immer dabei", emoji: "🧡", key: "social" as PersonalityKey },
      { text: "Snape – nachts am produktivsten", emoji: "🐍", key: "owl" as PersonalityKey },
    ],
  },
  {
    text: "Du bestellst Pizza. Was passiert?",
    answers: [
      { text: "Extra scharf, experimentelle Toppings", emoji: "🌶️", key: "bold" as PersonalityKey },
      { text: "Margherita. Immer. Perfektion braucht nichts mehr", emoji: "☁️", key: "zen" as PersonalityKey },
      { text: "Sammelbestellung für alle – du organisierst", emoji: "🤝", key: "social" as PersonalityKey },
      { text: "Um Mitternacht, allein, kalt aus der Box", emoji: "🕛", key: "owl" as PersonalityKey },
    ],
  },
  {
    text: "Dein idealer Urlaub?",
    answers: [
      { text: "Klettern, trekken, Abenteuer", emoji: "🧗", key: "bold" as PersonalityKey },
      { text: "Einsame Hütte, Berge, keine Notifications", emoji: "🏔️", key: "zen" as PersonalityKey },
      { text: "Gruppenreise mit vielen Freunden", emoji: "🏖️", key: "social" as PersonalityKey },
      { text: "Großstadt bei Nacht, Clubs, bis zum Morgen", emoji: "🌃", key: "owl" as PersonalityKey },
    ],
  },
  {
    text: "Welche Netflix-Serie bist du?",
    answers: [
      { text: "Breaking Bad – intensiv, kompromisslos", emoji: "🎬", key: "bold" as PersonalityKey },
      { text: "Dark – tiefgründig, ruhig, komplex", emoji: "🎋", key: "zen" as PersonalityKey },
      { text: "Friends – warm, lustig, immer zusammen", emoji: "😂", key: "social" as PersonalityKey },
      { text: "Stranger Things – nachts schauen, natürlich", emoji: "👁️", key: "owl" as PersonalityKey },
    ],
  },
  {
    text: "Dein Handy um 2 Uhr nachts?",
    answers: [
      { text: "Aus. Ich schlafe schon längst", emoji: "😴", key: "zen" as PersonalityKey },
      { text: "Lautlos, aber ich bin noch wach", emoji: "🔕", key: "bold" as PersonalityKey },
      { text: "Aktiv in 3 Gruppen-Chats", emoji: "💬", key: "social" as PersonalityKey },
      { text: "Voll aufgeladen, ich fange gerade erst an", emoji: "📱", key: "owl" as PersonalityKey },
    ],
  },
];

type Screen = "intro" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);
  const [result, setResult] = useState<PersonalityKey | null>(null);

  function startQuiz() {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setScreen("quiz");
  }

  function handleAnswer(key: PersonalityKey) {
    const newAnswers = [...answers, key];
    if (currentQ + 1 < questions.length) {
      setAnswers(newAnswers);
      setCurrentQ(currentQ + 1);
    } else {
      const counts: Record<PersonalityKey, number> = { bold: 0, zen: 0, social: 0, owl: 0 };
      newAnswers.forEach((a) => counts[a]++);
      const winner = (Object.entries(counts) as [PersonalityKey, number][])
        .sort((a, b) => b[1] - a[1])[0][0];
      setResult(winner);
      setScreen("result");
    }
  }

  // Confetti on result screen – must be before any conditional returns
  useEffect(() => {
    if (screen === "result") {
      const end = Date.now() + 2000;
      const colors = ["#B5845A", "#D4956A", "#F5ECD7", "#8B4513", "#FFD700"];
      const frame = () => {
        confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors });
        confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }
  }, [screen]);

  const cardStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.72)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    boxShadow: "0 8px 32px rgba(181,132,90,0.18)",
    border: "1px solid rgba(255,255,255,0.6)",
  };

  if (screen === "intro") {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div style={cardStyle} className="max-w-md w-full p-10 text-center">
          <div className="text-6xl mb-4">☕</div>
          <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: "#B5845A" }}>
            Basecamp Coffee
          </p>
          <h1 className="text-4xl font-bold mb-3 leading-tight" style={{ fontFamily: "var(--font-playfair)", color: "#3D2B1F" }}>
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            6 Fragen. Eine Kaffee-Identität. Dein Barista wartet schon.
          </p>
          <button
            onClick={startQuiz}
            className="w-full py-4 px-8 text-white font-bold text-lg rounded-2xl transition-all hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #B5845A, #D4956A)", borderRadius: "16px" }}
          >
            Quiz starten →
          </button>
        </div>
      </main>
    );
  }

  if (screen === "quiz") {
    const q = questions[currentQ];
    const progress = (currentQ / questions.length) * 100;

    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div style={cardStyle} className="max-w-lg w-full p-8">
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2" style={{ color: "#B5845A" }}>
              <span className="font-bold">Frage {currentQ + 1} von {questions.length}</span>
              <span>{Math.round(((currentQ + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "#F0E0C8" }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: "linear-gradient(90deg, #B5845A, #D4956A)" }}
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: "var(--font-playfair)", color: "#3D2B1F" }}>
            {q.text}
          </h2>

          <div className="flex flex-col gap-3">
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.key)}
                className="w-full p-4 text-left flex items-center gap-3 transition-all hover:scale-[1.02] active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "2px solid rgba(181,132,90,0.2)",
                  borderRadius: "16px",
                  cursor: "pointer",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#B5845A";
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(181,132,90,0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(181,132,90,0.2)";
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.8)";
                }}
              >
                <span className="text-2xl">{answer.emoji}</span>
                <span className="font-medium" style={{ color: "#3D2B1F" }}>{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  const p = personalities[result!];

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div style={cardStyle} className="max-w-md w-full p-10 text-center">
        <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: "#B5845A" }}>
          Deine Kaffee-Persönlichkeit
        </p>
        <div className="text-7xl mb-4">{p.emoji}</div>
        <h2 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair)", color: "#3D2B1F" }}>
          {p.name}
        </h2>
        <p className="text-lg mb-5" style={{ color: p.color }}>
          &ldquo;{p.tagline}&rdquo;
        </p>
        <div className="rounded-2xl p-5 mb-5" style={{ background: "rgba(181,132,90,0.1)", borderRadius: "16px" }}>
          <p className="text-xs uppercase tracking-widest font-bold mb-1" style={{ color: "#B5845A" }}>
            Dein Kaffee
          </p>
          <p className="text-xl font-bold" style={{ color: "#3D2B1F", fontFamily: "var(--font-playfair)" }}>
            {p.coffee}
          </p>
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed text-sm">{p.description}</p>
        <p className="text-xs text-gray-400 mb-6">Frag deinen Barista nach deinem <strong style={{ color: "#B5845A" }}>{p.coffee}</strong> beim nächsten Besuch ☕</p>
        <button
          onClick={startQuiz}
          className="w-full py-3 px-6 font-bold transition-all hover:opacity-90 active:scale-95"
          style={{
            background: "transparent",
            border: "2px solid #B5845A",
            color: "#B5845A",
            borderRadius: "16px",
          }}
        >
          Quiz wiederholen
        </button>
      </div>
    </main>
  );
}
