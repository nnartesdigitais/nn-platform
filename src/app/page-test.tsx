import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: heroes, error: heroesError } = await supabase
    .from("heroes")
    .select("*")
    .throwOnError();

  const { data: items, error: itemsError } = await supabase
    .from("hero_items")
    .select("*")
    .throwOnError();

  return (
    <div style={{ padding: 20 }}>
      <h1>NN Platform</h1>

      <h2>Heroes</h2>
      <pre>{JSON.stringify(heroes, null, 2)}</pre>

      <h2>Erro Heroes</h2>
      <pre>{JSON.stringify(heroesError, null, 2)}</pre>

      <h2>Hero Items</h2>
      <pre>{JSON.stringify(items, null, 2)}</pre>

      <h2>Erro Hero Items</h2>
      <pre>{JSON.stringify(itemsError, null, 2)}</pre>
    </div>
  );
}