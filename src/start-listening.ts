import { openHearlineAction } from "./hearline";

export default async function Command() {
  await openHearlineAction("start", "Hearline: Confirm start in Hearline");
}
