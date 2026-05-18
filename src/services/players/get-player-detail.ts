import { db } from "@/db";
import {
  players,
  members,
  positions,
  scores,
  events,
  eventParticipants,
  user,
} from "@/db/schemas";
import { desc, eq, sql } from "drizzle-orm";

export interface PlayerDetailDTO {
  id: string;
  memberId: string;
  name: string;
  email: string | null;
  phone: string | null;
  photoUrl: string | null;
  kitNumber: number | null;
  domainFoot: "DESTRO" | "CANHOTO" | null;
  position: string | null;
  totalGoals: number;
  eventHistory: PlayerEventHistoryDTO[];
}

export interface PlayerEventHistoryDTO {
  id: string;
  name: string;
  date: string;
  type: "RESENHA" | "AMISTOSO";
  finished: boolean;
  goalsInEvent: number;
}

export async function getPlayerDetail(
  playerId: string,
): Promise<PlayerDetailDTO | null> {
  const [player] = await db
    .select({
      id: players.id,
      memberId: players.memberId,
      kitNumber: players.kitNumber,
      domainFoot: players.domainFoot,

      name: sql<string>`coalesce(${members.surname}, ${user.name}, 'Jogador')`,
      email: user.email,
      phone: members.phone,
      photoUrl: members.photoUrl,

      position: positions.name,
    })
    .from(players)
    .innerJoin(members, eq(members.id, players.memberId))
    .leftJoin(user, eq(user.id, members.userId))
    .leftJoin(positions, eq(positions.id, players.positionId))
    .where(eq(players.id, playerId))
    .limit(1);

  if (!player) {
    return null;
  }

  const [goalsResult] = await db
    .select({
      totalGoals: sql<number>`coalesce(sum(${scores.scoreQuantity}), 0)::int`,
    })
    .from(scores)
    .where(eq(scores.memberId, player.memberId));

  const eventHistory = await db
    .select({
      id: events.id,
      name: events.name,
      date: events.date,
      type: events.type,
      finished: events.finished,

      goalsInEvent: sql<number>`
        coalesce(sum(${scores.scoreQuantity}), 0)::int
      `,
    })
    .from(eventParticipants)
    .innerJoin(events, eq(events.id, eventParticipants.eventId))
    .leftJoin(
      scores,
      sql`
        ${scores.eventId} = ${events.id}
        and ${scores.memberId} = ${player.memberId}
      `,
    )
    .where(eq(eventParticipants.memberId, player.memberId))
    .groupBy(events.id)
    .orderBy(desc(events.date));

  return {
    ...player,
    totalGoals: goalsResult?.totalGoals ?? 0,
    eventHistory,
  };
}
