export type ChallengeStatus = "SUCCESS" | "FAIL" | "SKIP";

export type ChallengeLog = {
  date: string;
  status: ChallengeStatus;
  memo?: string;
  mood?: string;
};

export type Challenge = {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  totalDays: number;
  logs: ChallengeLog[];
};