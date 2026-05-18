import { db } from "@/db";
import {
  players,
  members,
  positions,
  scores,
  eventParticipants,
  user,
} from "@/db/schemas";
import { eq, sql } from "drizzle-orm";

export interface PlayerCardDTO {
  id: string;
  memberId: string;
  name: string;
  number: number;
  position: string;
  goals: number;
  matches: number;
  photo: string | null;
}
export interface PlayersPageDTO {
  players: PlayerCardDTO[];
}
export async function getPlayersPageData() {
  const result = await db
    .select({
      id: players.id,
      memberId: players.memberId,

      name: sql<string>`
        coalesce(${members.surname}, ${user.name}, 'Jogador')
      `,

      number: sql<number>`
        coalesce(${players.kitNumber}, 0)::int
      `,

      position: sql<string>`
        coalesce(${positions.name}, '—')
      `,

      photo: members.photoUrl,

      goals: sql<number>`
        coalesce(sum(${scores.scoreQuantity}), 0)::int
      `,

      matches: sql<number>`
        count(distinct ${eventParticipants.eventId})::int
      `,
    })
    .from(players)
    .innerJoin(members, eq(members.id, players.memberId))
    .leftJoin(user, eq(user.id, members.userId))
    .leftJoin(positions, eq(positions.id, players.positionId))
    .leftJoin(scores, eq(scores.memberId, players.memberId))
    .leftJoin(
      eventParticipants,
      eq(eventParticipants.memberId, players.memberId),
    )
    .groupBy(players.id, members.id, user.id, positions.id);

  return {
    players: result,
  };
}
