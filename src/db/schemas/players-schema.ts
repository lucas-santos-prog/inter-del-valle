import { pgTable, uuid, integer, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { members } from "./members.schema";
import { positions } from "./positions-schema";

export const domainFootEnum = pgEnum("domain_foot", ["DESTRO", "CANHOTO"]);

export const players = pgTable("players", {
  id: uuid("id").defaultRandom().primaryKey(),

  memberId: uuid("member_id")
    .notNull()
    .references(() => members.id, { onDelete: "cascade" }),

  positionId: uuid("position_id").references(() => positions.id, {
    onDelete: "set null",
  }),

  domainFoot: domainFootEnum("domain_foot"),
  kitNumber: integer("kit_number"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
