export interface Comment {
  username: string;
  text: string;
  profilePic: string;
}

export type Step =
  | "LOGIN"
  | "VERIFY"
  | "INPUT"
  | "EXTRACTING"
  | "OPTIONS"
  | "FILTER"
  | "RAFFLE"
  | "RESULT";
