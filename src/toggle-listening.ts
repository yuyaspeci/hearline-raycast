import { openHearlineAction } from "./hearline";

export default async function Command() {
  await openHearlineAction("toggle", "Hearline: Toggled live subtitles");
}
