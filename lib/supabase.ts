import { createClient } from '@supabase/supabase-js';

// Aqui o código vai buscar aquelas chaves secretas que você colocou no .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Essa linha cria o "controle remoto" que vai conversar com o seu banco
export const supabase = createClient(supabaseUrl, supabaseKey);