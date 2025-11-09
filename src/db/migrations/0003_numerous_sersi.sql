ALTER TABLE "users" ADD COLUMN "hashed_password" varchar(24) DEFAULT 'unset';--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_hashed_password_unique" UNIQUE("hashed_password");