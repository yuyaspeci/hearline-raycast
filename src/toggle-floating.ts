import { openHearlineAction } from "./hearline";

export default async function Command() {
  await openHearlineAction("floating", "Hearline: Toggled floating subtitle bar");
}
