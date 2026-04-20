export interface AgentRequest {
  message: string;
  grade: number;
  lessonContext?: string;
}

export interface AgentResponse {
  reply: string;
}
