-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'OPERATOR');

-- CreateEnum
CREATE TYPE "ChargeBy" AS ENUM ('WEIGHT', 'QTY');

-- CreateEnum
CREATE TYPE "VoucherStatus" AS ENUM ('OPEN', 'CLOSED');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PAID', 'PARTIAL', 'PENDING');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'OPERATOR',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cities" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "cities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "parties" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "contact" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "parties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "items" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "charge_by" "ChargeBy" NOT NULL DEFAULT 'QTY',
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "general_rates" (
    "id" SERIAL NOT NULL,
    "city_id" INTEGER NOT NULL,
    "item_id" INTEGER NOT NULL,
    "rent_rate" DECIMAL(12,2) NOT NULL,
    "labor_rate" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "general_rates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "party_rates" (
    "id" SERIAL NOT NULL,
    "party_id" INTEGER NOT NULL,
    "city_id" INTEGER NOT NULL,
    "item_id" INTEGER NOT NULL,
    "rent_rate" DECIMAL(12,2) NOT NULL,
    "labor_rate" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "party_rates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vehicles" (
    "id" SERIAL NOT NULL,
    "vehicle_number" TEXT NOT NULL,
    "driver_name" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "vehicles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vouchers" (
    "id" SERIAL NOT NULL,
    "voucher_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "vehicle_id" INTEGER NOT NULL,
    "city_id" INTEGER NOT NULL,
    "status" "VoucherStatus" NOT NULL DEFAULT 'OPEN',
    "total_rent" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "total_labor" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "total_bilty_charges" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "total_tt" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "total_advance" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "grand_total" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "vouchers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bilties" (
    "id" SERIAL NOT NULL,
    "bilty_number" TEXT NOT NULL,
    "bilty_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "voucher_id" INTEGER,
    "city_id" INTEGER NOT NULL,
    "party_id" INTEGER NOT NULL,
    "item_id" INTEGER NOT NULL,
    "quantity" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "weight" DECIMAL(12,2),
    "rent" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "labor" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "bilty_charges" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "tt" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "advance" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bilties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cash_recovery" (
    "id" SERIAL NOT NULL,
    "voucher_id" INTEGER NOT NULL,
    "expected_amount" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "received_amount" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "remaining" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cash_recovery_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "backup_logs" (
    "id" SERIAL NOT NULL,
    "backup_path" TEXT NOT NULL,
    "taken_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "size_mb" DECIMAL(8,2) NOT NULL DEFAULT 0,

    CONSTRAINT "backup_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "general_rates_city_id_item_id_key" ON "general_rates"("city_id", "item_id");

-- CreateIndex
CREATE UNIQUE INDEX "party_rates_party_id_city_id_item_id_key" ON "party_rates"("party_id", "city_id", "item_id");

-- CreateIndex
CREATE UNIQUE INDEX "cash_recovery_voucher_id_key" ON "cash_recovery"("voucher_id");

-- AddForeignKey
ALTER TABLE "general_rates" ADD CONSTRAINT "general_rates_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "general_rates" ADD CONSTRAINT "general_rates_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "party_rates" ADD CONSTRAINT "party_rates_party_id_fkey" FOREIGN KEY ("party_id") REFERENCES "parties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "party_rates" ADD CONSTRAINT "party_rates_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "party_rates" ADD CONSTRAINT "party_rates_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vouchers" ADD CONSTRAINT "vouchers_vehicle_id_fkey" FOREIGN KEY ("vehicle_id") REFERENCES "vehicles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vouchers" ADD CONSTRAINT "vouchers_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bilties" ADD CONSTRAINT "bilties_voucher_id_fkey" FOREIGN KEY ("voucher_id") REFERENCES "vouchers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bilties" ADD CONSTRAINT "bilties_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bilties" ADD CONSTRAINT "bilties_party_id_fkey" FOREIGN KEY ("party_id") REFERENCES "parties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bilties" ADD CONSTRAINT "bilties_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_recovery" ADD CONSTRAINT "cash_recovery_voucher_id_fkey" FOREIGN KEY ("voucher_id") REFERENCES "vouchers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
