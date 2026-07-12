interface DashboardCardProps {
  title:string;
  value:string;
  icon:string;
}


export default function DashboardCard({
  title,
  value,
  icon,
}:DashboardCardProps){

return (

<div
style={{
background:"#ffffff",
padding:25,
borderRadius:20,
flex:1,
minWidth:220,
boxShadow:"0 5px 20px rgba(0,0,0,0.05)",
}}

>

<div
style={{
fontSize:32,
}}
>
{icon}
</div>


<h3>
{title}
</h3>


<p
style={{
fontSize:32,
fontWeight:700,
margin:0,
}}
>
{value}
</p>


</div>

);

}