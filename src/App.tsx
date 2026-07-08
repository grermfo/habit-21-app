import { useEffect, useState } from "react";
import type { Challenge } from "./types/challenge";
import { getChallenges, saveChallenges } from "./data/storage";
import ChallengeCard from "./components/ChallengeCard";
import ChallengeCalendar from "./components/ChallengeCalendar";

function App() {
  const [title, setTitle] = useState("");
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);

  useEffect(() => {
    const saved = getChallenges();
    setChallenges(saved);
  }, []);

  useEffect(() => {
  console.log("선택된 챌린지:", selectedChallengeId);
  }, [selectedChallengeId]);

  const getToday = () => {
    //return new Date().toISOString().slice(0, 10);
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    console.log(
      `오늘 날짜: ${year}-${month}-${day}`
    )

    return `${year}-${month}-${day}`;
  };

  const handleAddChallenge = () => {
    if (!title.trim()) return;

    const newChallenge: Challenge = {
      id: crypto.randomUUID(),
      title,
      startDate: getToday(),
      totalDays: 21,
      logs: [],
    };

    const updated = [...challenges, newChallenge];

    setChallenges(updated);
    saveChallenges(updated);
    setTitle("");
  };

  const handleCheck = (
    challengeId: string,
    status: "SUCCESS" | "FAIL" | "SKIP"
  ) => {
    const today = getToday();

    const updated = challenges.map((challenge) => {
      if (challenge.id !== challengeId) return challenge;

      const filteredLogs = challenge.logs.filter(
        (log) => log.date !== today
      );

      return {
        ...challenge,
        logs: [
          ...filteredLogs,
          {
            date: today,
            status,
          },
        ],
      };
    });

    setChallenges(updated);
    saveChallenges(updated);
  };

  const handleDeleteChallenge = (challengeId: string, title: string) => {
    if (!confirm(`"${title}" 챌린지를 삭제할까요?`)) return;

    const updated = challenges.filter(
      (challenge) => challenge.id !== challengeId
    );

    setChallenges(updated);
    saveChallenges(updated);
  };

  const selectedChallenge = challenges.find(
    (challenge) => challenge.id === selectedChallengeId
  );

  return (
  <div
    style={{
      maxWidth: 720,
      margin: "0 auto",
      padding: 32,
      fontFamily: "Arial, sans-serif",
    }}
  >
    <h1>21일 챌린지</h1>

    <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
      <input
        type="text"
        placeholder="습관 입력"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          flex: 1,
          padding: 10,
          border: "1px solid #ccc",
          borderRadius: 8,
        }}
      />

      <button onClick={handleAddChallenge}>추가</button>
    </div>

    {challenges.map((challenge) => (
      <ChallengeCard
        key={challenge.id}
        challenge={challenge}
        onCheck={handleCheck}
        onDelete={handleDeleteChallenge}
        onSelect={setSelectedChallengeId}
      />
    ))}

      <hr />

    <h2>챌린지 달력</h2>

    <ChallengeCalendar challenge={selectedChallenge} />

  

  </div>


);
}

export default App;