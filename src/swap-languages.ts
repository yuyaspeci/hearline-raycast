import { openHearlineAction } from "./hearline";

export default async function Command() {
  await openHearlineAction("swap", "Hearline: Swapped translation languages");
}
