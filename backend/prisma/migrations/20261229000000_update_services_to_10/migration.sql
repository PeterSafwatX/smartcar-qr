-- Remove services not in the 10 active service types
DELETE FROM "Service"
WHERE "service_type"::text NOT IN (
  'TYRE_CHANGE',
  'OIL_CHANGE',
  'CAR_WASH',
  'TOW_SERVICE',
  'BATTERY_REPLACEMENT',
  'BRAKE_SERVICE',
  'ENGINE_DIAGNOSTICS',
  'AC_SERVICE',
  'CAR_ELECTRICAL',
  'FUEL_DELIVERY'
);

-- Narrow ServiceType enum to the 10 supported services
CREATE TYPE "ServiceType_new" AS ENUM (
  'TYRE_CHANGE',
  'OIL_CHANGE',
  'CAR_WASH',
  'TOW_SERVICE',
  'BATTERY_REPLACEMENT',
  'BRAKE_SERVICE',
  'ENGINE_DIAGNOSTICS',
  'AC_SERVICE',
  'CAR_ELECTRICAL',
  'FUEL_DELIVERY'
);

ALTER TABLE "Service"
ALTER COLUMN "service_type" TYPE "ServiceType_new"
USING ("service_type"::text::"ServiceType_new");

ALTER TYPE "ServiceType" RENAME TO "ServiceType_old";
ALTER TYPE "ServiceType_new" RENAME TO "ServiceType";
DROP TYPE "ServiceType_old";
