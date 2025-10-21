ALTER TABLE "balances" ADD COLUMN "user_email" varchar(255);--> statement-breakpoint
ALTER TABLE "balances" ADD COLUMN "user_first_name" varchar(255);--> statement-breakpoint
ALTER TABLE "balances" ADD COLUMN "user_name" varchar(255);--> statement-breakpoint
ALTER TABLE "deposits" ADD COLUMN "user_name" varchar(255);--> statement-breakpoint
ALTER TABLE "investments" ADD COLUMN "user_email" varchar(255);--> statement-breakpoint
ALTER TABLE "investments" ADD COLUMN "user_first_name" varchar(255);--> statement-breakpoint
ALTER TABLE "investments" ADD COLUMN "user_name" varchar(255);--> statement-breakpoint
ALTER TABLE "payment_methods" ADD COLUMN "user_email" varchar(255);--> statement-breakpoint
ALTER TABLE "payment_methods" ADD COLUMN "user_first_name" varchar(255);--> statement-breakpoint
ALTER TABLE "payment_methods" ADD COLUMN "user_name" varchar(255);--> statement-breakpoint
ALTER TABLE "transactions" ADD COLUMN "user_email" varchar(255);--> statement-breakpoint
ALTER TABLE "transactions" ADD COLUMN "user_first_name" varchar(255);--> statement-breakpoint
ALTER TABLE "transactions" ADD COLUMN "user_name" varchar(255);--> statement-breakpoint
ALTER TABLE "withdrawals" ADD COLUMN "user_email" varchar(255);--> statement-breakpoint
ALTER TABLE "withdrawals" ADD COLUMN "user_first_name" varchar(255);--> statement-breakpoint
ALTER TABLE "withdrawals" ADD COLUMN "user_name" varchar(255);--> statement-breakpoint
ALTER TABLE "balances" ADD CONSTRAINT "balances_user_email_users_email_fk" FOREIGN KEY ("user_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deposits" ADD CONSTRAINT "deposits_user_email_users_email_fk" FOREIGN KEY ("user_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "investments" ADD CONSTRAINT "investments_user_email_users_email_fk" FOREIGN KEY ("user_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_methods" ADD CONSTRAINT "payment_methods_user_email_users_email_fk" FOREIGN KEY ("user_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_user_email_users_email_fk" FOREIGN KEY ("user_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "withdrawals" ADD CONSTRAINT "withdrawals_user_email_users_email_fk" FOREIGN KEY ("user_email") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;