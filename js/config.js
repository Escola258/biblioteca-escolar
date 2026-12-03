// Este arquivo liga o nosso site ao banco de dados Supabase.
// Estes dois dados são próprios para uso no site. Mesmo assim, não compartilhe senhas.
// Nunca coloque aqui a chave secreta do projeto. Ela não pode ficar no navegador.
 
const SUPABASE_URL = "https://pstilddqhceztegupmpb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_DYt2E8Dmf3il-sofBrYISA_Bqx47ThC";
 
// A variável db será usada nos outros arquivos para acessar o banco.
const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);