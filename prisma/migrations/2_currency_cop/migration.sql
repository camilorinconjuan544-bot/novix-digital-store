ALTER TABLE "Product" ALTER COLUMN "currency" SET DEFAULT 'COP';
ALTER TABLE "Order" ALTER COLUMN "currency" SET DEFAULT 'COP';
UPDATE "Product" SET "currency" = 'COP' WHERE "currency" = 'MXN';
UPDATE "Order" SET "currency" = 'COP' WHERE "currency" = 'MXN';
