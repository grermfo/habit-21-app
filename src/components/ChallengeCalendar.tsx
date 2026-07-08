import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import type { Challenge } from "../types/challenge";

type Props = {
  challenge?: Challenge;
};

function formatDate(date: Date) {
  const today = date;
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");


    return `${year}-${month}-${day}`;
}

function ChallengeCalendar({ challenge }: Props) {
  return (
    <div>
      <h3>{challenge?.title ?? "챌린지를 선택해 주세요"}</h3>

      <Calendar
        tileClassName={({ date }) => {
          if (!challenge) return null;

          const dateString = formatDate(date);

          const log = challenge.logs.find(
            (log) => log.date === dateString
          );

          if (log?.status === "SUCCESS") return "success-day";
          if (log?.status === "FAIL") return "fail-day";
          if (log?.status === "SKIP") return "skip-day";

          return null;
        }}
      />
    </div>
  );
}

export default ChallengeCalendar;

