-- Códigos de un solo uso enviados al correo del administrador para restablecer
-- la contraseña. Se guardan hasheados, con vencimiento y contador de intentos.

CREATE TABLE IF NOT EXISTS "AdminEmailCode" (
    "id" TEXT NOT NULL,
    "adminId" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "purpose" TEXT NOT NULL DEFAULT 'password_reset',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdminEmailCode_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "AdminEmailCode_adminId_purpose_createdAt_idx"
  ON "AdminEmailCode"("adminId", "purpose", "createdAt");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint c
    JOIN pg_class t ON t.oid = c.conrelid
    JOIN pg_namespace n ON n.oid = t.relnamespace
    WHERE c.conname = 'AdminEmailCode_adminId_fkey'
      AND n.nspname = current_schema()
  ) THEN
    ALTER TABLE "AdminEmailCode"
      ADD CONSTRAINT "AdminEmailCode_adminId_fkey"
      FOREIGN KEY ("adminId") REFERENCES "AdminUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
