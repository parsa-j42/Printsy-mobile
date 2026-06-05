import type { PrintsyClient } from "./contracts";
import { mockClient } from "./mockClient";

// The single place the app chooses its data source. Swap mockClient for an HTTP-backed
// implementation of PrintsyClient to go live; no screen or hook needs to change.
export const printsy: PrintsyClient = mockClient;
