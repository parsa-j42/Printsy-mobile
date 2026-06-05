import { printsy } from "../data/api/client";
import type { ListModelsParams } from "../data/api/contracts";
import { useAsync } from "./useAsync";

// Thin, typed hooks over the PrintsyClient. Screens use these and stay unaware of where
// the data comes from. Swapping the client (mock to real) changes nothing here.

export function useModels(params: ListModelsParams = {}) {
  return useAsync(() => printsy.listModels(params), [params.category, params.query]);
}

export function useModel(id: string) {
  return useAsync(() => printsy.getModel(id), [id]);
}

export function useNearbyPrinters(modelId: string) {
  return useAsync(() => printsy.nearbyPrinters(modelId), [modelId]);
}

export function useOrders() {
  return useAsync(() => printsy.listOrders(), []);
}

export function useOrder(id: string) {
  return useAsync(() => printsy.getOrder(id), [id]);
}

export function useDiscussion(modelId: string) {
  return useAsync(() => printsy.listDiscussion(modelId), [modelId]);
}

export function useProfile(userId: string) {
  return useAsync(() => printsy.getProfile(userId), [userId]);
}
