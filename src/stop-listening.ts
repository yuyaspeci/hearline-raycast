import { openHearlineAction } from "./hearline";

export default async function Command() {
  await openHearlineAction("stop", "Hearline: Stopped & saved session");
}
