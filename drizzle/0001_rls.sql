-- O app acessa o banco pelo servidor, com a conexão Postgres.
-- Ligar o RLS sem políticas fecha as tabelas para a API REST pública do Supabase (chave anon/publishable).
ALTER TABLE "brands" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "suggestions" ENABLE ROW LEVEL SECURITY;
