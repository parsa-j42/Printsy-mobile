import type { Id } from "./common";

// Discussion entries attached to a model. "made_this" entries are people showing off a
// print they finished, which doubles as social proof.
export type DiscussionKind = "question" | "comment" | "made_this";

export interface DiscussionComment {
  id: Id;
  modelId: Id;
  authorName: string;
  authorSeed: string;
  kind: DiscussionKind;
  text: string;
  /** For "made_this" entries, a seed for the illustrated photo of their print. */
  attachmentSeed?: string;
  likes: number;
  createdAt: string;
  replies: DiscussionReply[];
}

export interface DiscussionReply {
  id: Id;
  authorName: string;
  authorSeed: string;
  /** True when the reply is from the model's creator, shown with a small badge. */
  fromCreator: boolean;
  text: string;
  likes: number;
  createdAt: string;
}
