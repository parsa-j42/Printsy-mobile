/**
 * The data-access contract. Every screen talks to a PrintsyClient, never to the mock data
 * directly. To go live, implement this interface against a real backend (NestJS, etc.) and
 * swap the client in one place (see client.ts). Nothing in the UI has to change.
 */

import type { ModelCategory } from "../../types/common";
import type { DiscussionComment } from "../../types/discussion";
import type { Model } from "../../types/model";
import type { Order, OrderStatus } from "../../types/order";
import type { Review } from "../../types/review";
import type { User } from "../../types/user";
import type { RankedOwner } from "../../lib/ranking";

export interface ListModelsParams {
  category?: ModelCategory;
  query?: string;
}

export interface CreateRequestInput {
  modelId: string;
  ownerId: string;
  message?: string;
}

export interface ProfileResult {
  user: User;
  reviews: Review[];
}

export interface GeneratedDesign {
  model: Model;
  /** Echoed back so the UI can show what was asked for. */
  prompt: string;
}

export interface PrintsyClient {
  listModels(params?: ListModelsParams): Promise<Model[]>;
  getModel(id: string): Promise<Model | null>;

  /** Capable nearby makers for a model, already ranked best-match first. */
  nearbyPrinters(modelId: string): Promise<RankedOwner[]>;

  listOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | null>;
  createRequest(input: CreateRequestInput): Promise<Order>;
  setOrderStatus(id: string, status: OrderStatus): Promise<Order>;

  listDiscussion(modelId: string): Promise<DiscussionComment[]>;
  addComment(modelId: string, text: string): Promise<DiscussionComment>;

  getProfile(userId: string): Promise<ProfileResult | null>;

  /** Mocked AI generation. Returns a static design after a short "thinking" delay. */
  generateDesign(prompt: string): Promise<GeneratedDesign>;

  /** Mocked upload. Creates a printable model from a file name so the rest of the flow works. */
  uploadDesign(fileName: string): Promise<Model>;
}
