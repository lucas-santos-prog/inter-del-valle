import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { members } from "./members.schema";

export const adversaries = pgTable("adversaries", {
  id: uuid("id").defaultRandom().primaryKey(),

  teamName: text("team_name").notNull(),
  logoUrl: text("logo_url"),
  teamAddress: text("team_address"),
  teamPostalCode: text("team_postal_code"),

  presidentMemberId: uuid("president_member_id").references(() => members.id, {
    onDelete: "set null",
  }),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
