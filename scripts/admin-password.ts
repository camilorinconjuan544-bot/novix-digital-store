/**
 * Crea un administrador o restablece su contraseña.
 *
 * Uso:
 *   ADMIN_EMAIL=admin@novix.store ADMIN_PASSWORD='...' npm run admin:password
 *
 * Opcionales: ADMIN_NAME, ADMIN_ROLE (por defecto `owner`).
 * Nunca imprime la contraseña; solo confirma el correo afectado.
 */
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";

async function main() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";

  if (!email) throw new Error("Falta ADMIN_EMAIL");
  if (password.length < 10) throw new Error("ADMIN_PASSWORD debe tener al menos 10 caracteres");

  const passwordHash = await bcrypt.hash(password, 12);
  const name = process.env.ADMIN_NAME || "NØVIX Owner";
  const role = process.env.ADMIN_ROLE || "owner";

  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash, active: true, role },
    create: { email, name, passwordHash, role },
  });

  // Una contraseña nueva invalida las sesiones abiertas con la anterior.
  const revoked = await prisma.session.deleteMany({ where: { adminId: admin.id } });

  console.log(`Administrador listo: ${admin.email} (rol ${admin.role})`);
  console.log(`Sesiones revocadas: ${revoked.count}`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
