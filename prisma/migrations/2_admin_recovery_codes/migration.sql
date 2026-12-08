-- Códigos de recuperación de acceso: permiten restablecer la contraseña (y
-- saltar el segundo factor) cuando no se puede entrar al panel.

CREATE TABLE IF NOT EXISTS "AdminRecoveryCode" (
    "id" TEXT NOT NULL,
    "adminId" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdminRecoveryCode_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "AdminRecoveryCode_adminId_usedAt_idx"
  ON "AdminRecoveryCode"("adminId", "usedAt");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint c
    JOIN pg_class t ON t.oid = c.conrelid
    JOIN pg_namespace n ON n.oid = t.relnamespace
    WHERE c.conname = 'AdminRecoveryCode_adminId_fkey'
      AND n.nspname = current_schema()
  ) THEN
    ALTER TABLE "AdminRecoveryCode"
      ADD CONSTRAINT "AdminRecoveryCode_adminId_fkey"
      FOREIGN KEY ("adminId") REFERENCES "AdminUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
