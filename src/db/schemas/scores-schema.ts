import { pgTable, integer, timestamp, uuid } from "drizzle-orm/pg-core";
import { members } from "./members.schema";
import { events } from "./events-schema";

export const scores = pgTable("scores", {
  id: uuid("id").defaultRandom().primaryKey(),

  memberId: uuid("member_id")
    .notNull()
    .references(() => members.id, { onDelete: "cascade" }),

  eventId: uuid("event_id")
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),

  scoreQuantity: integer("score_quantity").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
