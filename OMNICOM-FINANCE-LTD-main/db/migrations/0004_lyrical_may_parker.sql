ALTER TABLE "kyc" ALTER COLUMN "id" SET DATA TYPE uuid USING "id"::uuid;--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "user_id" SET DATA TYPE varchar;