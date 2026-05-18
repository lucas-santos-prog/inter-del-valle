import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { members } from "./members.schema";

export const socialMedias = pgTable("social_medias", {
  id: uuid("id").defaultRandom().primaryKey(),

  memberId: uuid("member_id")
    .notNull()
    .references(() => members.id, { onDelete: "cascade" }),

  name: text("name").notNull(),
  link: text("link").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
