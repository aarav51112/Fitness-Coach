export type ChatRole = "user" | "coach" | "system";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
};
