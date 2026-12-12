export function deployStateLabel(state: string): string {
  switch (state) {
    case "READY":
      return "Ready";
    case "BUILDING":
    case "INITIALIZING":
    case "QUEUED":
      return "Building";
    case "ERROR":
      return "Error";
    case "CANCELED":
      return "Canceled";
    case "SNAPSHOT":
      return "Snapshot";
    default:
      return state || "Unknown";
  }
}

export function hostOf(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
