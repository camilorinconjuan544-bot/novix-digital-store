import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(__dirname, "..");

export default function setup() {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    throw new Error(
      "TEST_DATABASE_URL no está definida. Apunta a una base PostgreSQL de pruebas (ver .env.example).",
    );
  }

  // `migrate reset` recrea el esquema de pruebas desde prisma/migrations, así que
  // la suite también valida que las migraciones generen el esquema esperado.
  execFileSync("npx", ["prisma", "migrate", "reset", "--force", "--skip-seed", "--skip-generate"], {
    cwd: root,
    env: { ...process.env, DATABASE_URL: url, DIRECT_URL: url },
    stdio: "pipe",
  });
}
