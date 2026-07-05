/* ============================================================
   PROJECT LIST — this is the ONLY thing you edit to add work.
   type: "image" or "video" (mp4 URL) or "youtube" (embed URL)
   src:  leave "" to show a placeholder card until you add media
   cat:  Heat | Glare | Privacy | Commercial
   ============================================================ */
const PROJECTS=[
 {type:"image",src:"",cat:"Glare",title:"Living Room Glare — Curtains Retired",city:"McKinney, TX",desc:"Homeowner kept curtains closed all day against west-facing glare. Ceramic film installed — curtains open, view back, glare gone."},
 {type:"image",src:"",cat:"Heat",title:"Roller Shades Down to Roller Shades Up",city:"Frisco, TX",desc:"Afternoon heat made this room unusable. Transitional film cut the heat load without darkening the space."},
 {type:"video",src:"",cat:"Heat",title:"Before & After: Living Room Transformation",city:"Prosper, TX",desc:"Cross-dissolve before/after of a full living room install — same light, same view, none of the heat."},
 {type:"image",src:"",cat:"Privacy",title:"Street-Facing Windows, Blinds Open",city:"McKinney, TX",desc:"Daytime privacy film — neighbors see a reflection, homeowners keep their light and their view out."},
 {type:"video",src:"",cat:"Commercial",title:"On the Job: CoolVu Truck On Site",city:"North Texas",desc:"A look at the crew at work — Bobby and Loren handling a full-glass commercial front."},
 {type:"image",src:"",cat:"Commercial",title:"Storefront Heat & Fade Protection",city:"McKinney, TX",desc:"Merchandise near all-glass frontage was fading fast. Solar film blocks 99.9% of UV and the bulk of solar heat."}
];
const cats=["All","Heat","Glare","Privacy","Commercial"];
const filters=document.getElementById("filters"),grid=document.getElementById("grid");
let active="All";
function media(p){
 if(!p.src)return '<div class="ph"><b>'+p.title+'</b><span>Photo/video coming soon — paste the media URL into the PROJECTS list to display it here.</span></div>';
 if(p.type==="video")return '<video src="'+p.src+'" controls playsinline preload="metadata"></video>';
 if(p.type==="youtube")return '<iframe src="'+p.src+'" allowfullscreen loading="lazy"></iframe>';
 return '<img src="'+p.src+'" alt="'+p.title+'" loading="lazy">';
}
function render(){
 grid.innerHTML=PROJECTS.filter(p=>active==="All"||p.cat===active).map(p=>
  '<div class="project"><div class="media">'+media(p)+'</div><div class="meta"><span class="tag">'+p.cat+' · '+p.city+'</span><h3>'+p.title+'</h3><p>'+p.desc+'</p></div></div>'
 ).join("");
}
filters.innerHTML=cats.map(c=>'<button class="filter'+(c===active?" active":"")+'" data-c="'+c+'">'+c+'</button>').join("");
filters.addEventListener("click",e=>{
 if(!e.target.dataset.c)return;
 active=e.target.dataset.c;
 [...filters.children].forEach(b=>b.classList.toggle("active",b.dataset.c===active));
 render();
});
render();