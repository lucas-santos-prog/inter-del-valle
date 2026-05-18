import { PlayersClientSection } from "@/components/website/sections/PlayersClientSection";
import { getPlayersPageData } from "@/services/players/get-players-page-data";

export default async function PlayersPage() {
  const data = await getPlayersPageData();

  return <PlayersClientSection data={data} />;
}
