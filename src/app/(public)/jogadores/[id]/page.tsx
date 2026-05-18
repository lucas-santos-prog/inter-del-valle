import { notFound } from "next/navigation";

import { getPlayerDetail } from "@/services/players/get-player-detail";
import { PlayerDetailClient } from "@/components/website/sections/PlayerDetailClientSection";

interface PlayerDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PlayerDetailPage({
  params,
}: PlayerDetailPageProps) {
  const { id } = await params;

  const player = await getPlayerDetail(id);

  if (!player) {
    notFound();
  }

  return <PlayerDetailClient player={player} />;
}
