import {
  pgTable,
  text,
  date,
  time,
  integer,
  boolean,
  timestamp,
  uuid,
  pgEnum,
} from "drizzle-orm/pg-core";
import { adversaries } from "./adversaries-schema";

export const eventTypeEnum = pgEnum("event_type", ["RESENHA", "AMISTOSO"]);

export const events = pgTable("events", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: text("name").notNull(),
  description: text("description"),

  score: integer("score").default(0),
  scored: integer("scored").default(0),

  date: date("date").notNull(),
  hour: time("hour"),

  address: text("address"),

  participantLimit: integer("participant_limit"),

  adversaryId: uuid("adversary_id").references(() => adversaries.id, {
    onDelete: "set null",
  }),

  type: eventTypeEnum("type").notNull(),

  finished: boolean("finished").default(false).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
