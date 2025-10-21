ALTER TABLE "kyc" ALTER COLUMN "id" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "user_id" SET DATA TYPE text;