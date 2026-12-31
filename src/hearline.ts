import { getApplications, open, showHUD, showToast, Toast } from "@raycast/api";

const HEARLINE_BUNDLE_ID = "com.shengyi.Lingo";
const HEARLINE_APP_STORE_URL = "https://apps.apple.com/app/id6835448054";

export async function isHearlineInstalled(): Promise<boolean> {
  const apps = await getApplications();
  return apps.some(
    (app) => app.bundleId === HEARLINE_BUNDLE_ID || app.name.toLowerCase().includes("hearline")
  );
}

export async function openHearlineAction(
  path: string,
  hudMessage: string,
  queryParams?: Record<string, string>
): Promise<void> {
  const installed = await isHearlineInstalled();
  if (!installed) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Hearline is not installed",
      message: "Install Hearline for Mac from the Mac App Store.",
      primaryAction: {
        title: "Open Mac App Store",
        onAction: () => open(HEARLINE_APP_STORE_URL),
      },
    });
    return;
  }

  let url = `hearline://${path}`;
  if (queryParams) {
    const search = new URLSearchParams(queryParams).toString();
    if (search.length > 0) {
      url += `?${search}`;
    }
  }

  await open(url);
  await showHUD(hudMessage);
}
