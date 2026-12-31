import { LaunchProps } from "@raycast/api";
import { openHearlineAction } from "./hearline";

interface SearchArguments {
  query?: string;
}

export default async function Command(props: LaunchProps<{ arguments: SearchArguments }>) {
  const query = (props.arguments.query ?? "").trim();
  await openHearlineAction(
    "search",
    query ? `Hearline: Searching "${query}"` : "Hearline: Opened transcript search",
    query ? { q: query } : undefined
  );
}
