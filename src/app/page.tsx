import { supabase } from "@/lib/supabase";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DashboardCard from "@/components/DashboardCard";


export default async function Home() {


const {data: heroes}=await supabase
.from("heroes")
.select("*")
.eq("ativo",true);



const {data: items}=await supabase
.from("hero_items")
.select("*");



const hero=heroes?.[0];


const heroImage=items?.find(
(item)=>item.hero_id===hero?.id
);



return (

<div
style={{
display:"flex",
minHeight:"100vh",
background:"#f3f4f6",
}}

>


<Sidebar />


<main
style={{
flex:1,
padding:40,
}}


>


<Header />


<div
style={{
display:"flex",
gap:20,
flexWrap:"wrap",
}}

>


<DashboardCard
title="Heroes"
value={String(heroes?.length || 0)}
icon="🎨"
/>


<DashboardCard
title="Imagens"
value={String(items?.length || 0)}
icon="🖼️"
/>


<DashboardCard
title="Sistema"
value="Online"
icon="🟢"
/>


</div>



{hero && (

<div
style={{
marginTop:40,
background:"#fff",
padding:30,
borderRadius:20,
}}

>


<h2>
{hero.titulo}
</h2>


{heroImage && (

<img
src={heroImage.url}
alt={hero.titulo}
style={{
width:350,
borderRadius:20,
}}
/>

)}


</div>

)}



</main>


</div>

);

}