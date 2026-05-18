import { pgTable, timestamp, uuid, primaryKey } from "drizzle-orm/pg-core";
import { events } from "./events-schema";
import { members } from "./members.schema";

export const eventParticipants = pgTable(
  "event_participants",
  {
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),

    memberId: uuid("member_id")
      .notNull()
      .references(() => members.id, { onDelete: "cascade" }),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    pk: primaryKey({
      columns: [table.eventId, table.memberId],
    }),
  }),
);
