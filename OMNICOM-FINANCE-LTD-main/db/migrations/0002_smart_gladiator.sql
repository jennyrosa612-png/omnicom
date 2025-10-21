ALTER TABLE "balances" DROP CONSTRAINT "balances_user_email_users_email_fk";
--> statement-breakpoint
ALTER TABLE "deposits" DROP CONSTRAINT "deposits_user_email_users_email_fk";
--> statement-breakpoint
ALTER TABLE "investments" DROP CONSTRAINT "investments_user_email_users_email_fk";
--> statement-breakpoint
ALTER TABLE "payment_methods" DROP CONSTRAINT "payment_methods_user_email_users_email_fk";
--> statement-breakpoint
ALTER TABLE "transactions" DROP CONSTRAINT "transactions_user_email_users_email_fk";
--> statement-breakpoint
ALTER TABLE "withdrawals" DROP CONSTRAINT "withdrawals_user_email_users_email_fk";
--> statement-breakpoint
ALTER TABLE "balances" DROP COLUMN "user_email";--> statement-breakpoint
ALTER TABLE "balances" DROP COLUMN "user_first_name";--> statement-breakpoint
ALTER TABLE "balances" DROP COLUMN "user_name";--> statement-breakpoint
ALTER TABLE "deposits" DROP COLUMN "user_email";--> statement-breakpoint
ALTER TABLE "deposits" DROP COLUMN "user_first_name";--> statement-breakpoint
ALTER TABLE "deposits" DROP COLUMN "user_name";--> statement-breakpoint
ALTER TABLE "investments" DROP COLUMN "user_email";--> statement-breakpoint
ALTER TABLE "investments" DROP COLUMN "user_first_name";--> statement-breakpoint
ALTER TABLE "investments" DROP COLUMN "user_name";--> statement-breakpoint
ALTER TABLE "payment_methods" DROP COLUMN "user_email";--> statement-breakpoint
ALTER TABLE "payment_methods" DROP COLUMN "user_first_name";--> statement-breakpoint
ALTER TABLE "payment_methods" DROP COLUMN "user_name";--> statement-breakpoint
ALTER TABLE "transactions" DROP COLUMN "user_email";--> statement-breakpoint
ALTER TABLE "transactions" DROP COLUMN "user_first_name";--> statement-breakpoint
ALTER TABLE "transactions" DROP COLUMN "user_name";--> statement-breakpoint
ALTER TABLE "withdrawals" DROP COLUMN "user_email";--> statement-breakpoint
ALTER TABLE "withdrawals" DROP COLUMN "user_first_name";--> statement-breakpoint
ALTER TABLE "withdrawals" DROP COLUMN "user_name";