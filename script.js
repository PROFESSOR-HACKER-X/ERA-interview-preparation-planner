let items=JSON.parse(localStorage.getItem("interviewPrep")||"null")||[
{q:"Tell me about yourself",cat:"Behavioural",conf:3,notes:"Present role, strongest skill, why this job.",done:false},
{q:"Why do you want this role?",cat:"Company",conf:2,notes:"Connect your goals with the company mission.",done:false},
{q:"Describe a problem you solved",cat:"Technical",conf:4,notes:"Situation, action, measurable result.",done:true}];
let filter="All";const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem("interviewPrep",JSON.stringify(items));
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function draw(){$("total").textContent=items.length;$("ready").textContent=items.filter(x=>x.conf>=4).length;$("practised").textContent=items.filter(x=>x.done).length;
const cats=["All",...new Set(items.map(x=>x.cat))];$("filters").innerHTML=cats.map(c=>'<button class="chip '+(c===filter?"on":"")+'" data-f="'+c+'">'+c+'</button>').join("");
document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;draw()});
$("list").innerHTML=items.map((x,i)=>({x,i})).filter(o=>filter==="All"||o.x.cat===filter).map(({x,i})=>'<div class="item"><b>'+esc(x.q)+'</b><p class="muted">'+x.cat+' &middot; Confidence '+x.conf+'/5'+(x.done?" &middot; Practised":"")+'</p><div class="bar"><i style="width:'+(x.conf*20)+'%"></i></div><p>'+esc(x.notes||"No notes yet.")+'</p><div class="row"><button class="ghost" data-done="'+i+'">'+(x.done?"Mark not practised":"Mark practised")+'</button><button class="ghost" data-del="'+i+'">Delete</button></div></div>').join("")||'<p class="muted">No questions in this category yet.</p>';
document.querySelectorAll("[data-done]").forEach(b=>b.onclick=()=>{items[+b.dataset.done].done=!items[+b.dataset.done].done;save();draw()});
document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{items.splice(+b.dataset.del,1);save();draw()})}
$("add").onclick=()=>{const q=$("q").value.trim();if(!q)return alert("Write the question first.");items.unshift({q,cat:$("cat").value,conf:Math.min(5,Math.max(1,+$("conf").value||3)),notes:$("notes").value.trim(),done:false});$("q").value="";$("notes").value="";save();draw()};
$("flash").onclick=()=>{if(!items.length)return;const x=items[Math.floor(Math.random()*items.length)];$("flashBox").innerHTML='<div class="item"><span class="muted">FLASHCARD - '+x.cat+'</span><h3>'+esc(x.q)+'</h3><button class="accent" id="reveal">Reveal answer notes</button><p id="answer" hidden>'+esc(x.notes||"No notes saved for this one.")+'</p></div>';$("reveal").onclick=()=>{$("answer").hidden=false}};
draw();
