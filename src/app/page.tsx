import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: heroes } = await supabase.from("heroes").select("*");

  const { data: items } = await supabase.from("hero_items").select("*");

  return (
    <div style={{ padding: 20 }}>
      <h1>NN Platform</h1>

      <h2>Heroes</h2>
      <pre>{JSON.stringify(heroes, null, 2)}</pre>

      <h2>Hero Items</h2>
      <pre>{JSON.stringify(items, null, 2)}</pre>
    </div>
  );
}