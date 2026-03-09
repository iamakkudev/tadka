export const up = (pgm) => {

  pgm.createTable("users", {
    id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
    name: { type: "text", notNull: true },
    email: { type: "text", unique: true, notNull: true },
    password_hash: { type: "text" },
    google_id: { type: "text" },
    created_at: { type: "timestamp", default: pgm.func("now()") }
  });

};