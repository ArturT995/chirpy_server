ALTER TABLE "users" DROP CONSTRAINT "users_hashed_password_unique";--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "hashed_password" SET DATA TYPE varchar(255);--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "hashed_password" SET DEFAULT 'unset';--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "hashed_password" SET NOT NULL;