import { pgTable, text, date, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const members = pgTable("members", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  surname: text("surname"),
  birthDate: date("birth_date"),
  phone: text("phone"),
  address: text("address"),
  postalCode: text("postal_code"),
  photoUrl: text("photo_url"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
