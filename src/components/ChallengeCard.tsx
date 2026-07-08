import type { Challenge, ChallengeStatus } from "../types/challenge";


type Props = {
  challenge: Challenge;
  onCheck: (challengeId: string, status: ChallengeStatus) => void;
  onDelete: (challengeId: string, challengeTitle: string) => void;
  onSelect: (challengeId: string) => void;
};

function ChallengeCard({ challenge, onCheck , onDelete, onSelect }: Props) {
  const today = new Date().toISOString().slice(0, 10);

  const todayLog = challenge.logs.find((log) => log.date === today);

  const successCount = challenge.logs.filter(
    (log) => log.status === "SUCCESS"
  ).length;

  return (
    <div
      onClick={() => onSelect(challenge.id)}
      style={{
        marginBottom: 20,
        padding: 20,
        border: "1px solid #e0e0e0",
        borderRadius: 16,
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        cursor: "pointer",
      }}
    >
      <h3>{challenge.title}</h3>

      <p>
        진행률: {successCount} / {challenge.totalDays}
      </p>

      <div style={{ display: "flex", gap: 4 }}>
        {Array.from({ length: challenge.totalDays }).map((_, index) => {
          const completed = index < successCount;

          return (
            <div
              key={index}
              style={{
                width: 20,
                height: 20,
                backgroundColor: completed ? "green" : "#ddd",
                borderRadius: 4,
              }}
            />
          );
        })}
      </div>

      <p>오늘 상태: {todayLog?.status ?? "미체크"}</p>

      <button onClick={(e) => {e.stopPropagation(); onCheck(challenge.id, "SUCCESS");}}>성공</button>
      <button onClick={(e) => {e.stopPropagation(); onCheck(challenge.id, "FAIL");}}>실패</button>
      <button onClick={(e) => {e.stopPropagation();  onCheck(challenge.id, "SKIP");}}>쉬어감</button>
      <button onClick={(e) => {e.stopPropagation(); onDelete(challenge.id, challenge.title);}}>삭제</button>

      
    </div>

    
  );
}

export default ChallengeCard;