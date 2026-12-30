export interface ResearchMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ResearchRequest {
  messages: ResearchMessage[];
  webSearch: boolean;
}

export interface ResearchSource {
  url: string;
  title: string;
}

export interface ResearchAnswer {
  text: string;
  sources: ResearchSource[];
}
