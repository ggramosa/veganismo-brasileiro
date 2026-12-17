CREATE TYPE "public"."message_status" AS ENUM('nova', 'lida');--> statement-breakpoint
CREATE TABLE "messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"message" text NOT NULL,
	"contact" text,
	"status" "message_status" DEFAULT 'nova' NOT NULL,
	"ip_hash" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"read_at" timestamp with time zone
);
--> statement-breakpoint
CREATE INDEX "messages_status_idx" ON "messages" USING btree ("status");--> statement-breakpoint
CREATE INDEX "messages_ip_idx" ON "messages" USING btree ("ip_hash","created_at");--> statement-breakpoint
ALTER TABLE "messages" ENABLE ROW LEVEL SECURITY;