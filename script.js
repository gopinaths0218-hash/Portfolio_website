const defaults = {
  name:"Gopinath S",
  tagline:"Aspiring developer and creative problem-solver interested in AI, web development, and practical technology projects.",
  about:"I'm Gopinath S, an aspiring developer who enjoys exploring artificial intelligence, building websites, and creating practical solutions through technology. I believe in learning by doing and improving with every project.",
  journey:"I develop my skills through academic learning, hands-on projects, experimentation, and exploring emerging technologies.",
  interests:"Artificial intelligence, web development, programming, creative problem-solving, and building useful digital tools.",
  goal:"To become a skilled technology professional and create innovative solutions that make everyday tasks easier.",
  contactText:"I'm open to learning opportunities, collaborations, and interesting conversations. Feel free to contact me.",
  location:"Coimbatore, Tamil Nadu, India",
  email:"gopinaths0218@gmail.com",
  phone:"9384873119",
  linkedin:"https://linkedin.com/in/gopinath-s-b5601a431/",
  skills:["HTML","CSS","JavaScript","Python","C / C++","Arduino","Artificial Intelligence","Problem Solving"],
  projects:[
    {title:"Muse Craft AI",description:"An AI-focused creative project designed to help turn ideas into engaging content and creative outputs.",link:"",file:""},
    {title:"Elderly People Fall in the Dark at Night",description:"A smart night-safety project designed to detect motion in low-light conditions and automatically illuminate a pathway to help reduce fall risks for elderly people.",link:"",file:""},
    {title:"Story and Script Creator",description:"A content-generation project that helps users create stories and scripts in selected languages.",link:"",file:""},
    {title:"Smart Canteen AI",description:"An AI-powered canteen concept focused on making food ordering and canteen operations smarter and more convenient.",link:"",file:""}
  ],
  certificates:[],
  profileImage:""
};
let data = loadData();
let editing = false, dialogType = "project";
const $ = id => document.getElementById(id);
function loadData(){try{return {...structuredClone(defaults),...JSON.parse(localStorage.getItem("myPortfolio")||"{}")}}catch(e){return structuredClone(defaults)}}
function saveData(){try{localStorage.setItem("myPortfolio",JSON.stringify(data));toast("Your changes are saved in this browser.");}catch(e){toast("Storage is full. Try smaller files.");}}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeURL(url){try{const u=new URL(url);return ["http:","https:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
function render(){
 document.querySelectorAll("[data-field]").forEach(el=>{const key=el.dataset.field;el.textContent=data[key]||"";el.contentEditable=editing?"true":"false";});
 document.querySelectorAll("[data-link]").forEach(a=>{const key=a.dataset.link;a.href=safeURL(data[key]);a.style.display=data[key]&&data[key]!=="#"?"inline":"none"});
 $("emailLink").textContent=data.email+" ↗";$("emailLink").href="mailto:"+data.email;
 $("phoneLink").textContent="+91 "+data.phone+" ↗";$("phoneLink").href="tel:"+data.phone;
 $("contactButton").href="mailto:"+data.email;
 $("skillList").innerHTML=data.skills.map((s,i)=>`<span class="skill-pill">${escapeHTML(s)} ${editing?`<button class="remove-btn" data-remove-skill="${i}">×</button>`:""}</span>`).join("")+(editing?'<button class="small-add" id="addSkill">＋ Add skill</button>':"");
 $("projectGrid").innerHTML=data.projects.map((p,i)=>`<article class="project-card"><div class="project-visual">${p.file?`<img src="${p.file}" alt="">`:"⌘"}</div><div class="project-content"><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p><div class="card-meta"><span>PROJECT ${String(i+1).padStart(2,"0")}</span>${p.link?`<a href="${safeURL(p.link)}" target="_blank" rel="noreferrer">View project ↗</a>`:""}${editing?`<button class="remove-btn" data-remove-project="${i}">Delete</button>`:""}</div></div></article>`).join("");
 $("certificateGrid").innerHTML=data.certificates.map((c,i)=>{
   const isPdf=!!(c.file && c.file.startsWith("data:application/pdf"));
   const preview=c.file ? (isPdf
     ? `<div class="certificate-file-preview pdf-preview"><span class="pdf-symbol">PDF</span><span>Certificate document</span></div>`
     : `<a class="certificate-file-preview image-preview" href="${c.file}" target="_blank" rel="noreferrer"><img src="${c.file}" alt="${escapeHTML(c.title)} certificate"></a>`) : "";
   const fileLink=c.file ? `<a href="${c.file}" target="_blank" rel="noreferrer">${isPdf?"Open PDF certificate ↗":"View full certificate ↗"}</a>` : c.link ? `<a href="${safeURL(c.link)}" target="_blank" rel="noreferrer">View credential ↗</a>` : "";
   return `<article class="certificate-card">${preview}<div class="certificate-icon">✧</div><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.description)}</p><div class="card-meta">${fileLink}${editing?`<button class="remove-btn" data-remove-certificate="${i}">Delete</button>`:""}</div></article>`;
 }).join("");
 $("projectEmpty").style.display=data.projects.length?"none":"block";$("certificateEmpty").style.display=data.certificates.length?"none":"block";
 $("profileImage").innerHTML=data.profileImage?`<img src="${data.profileImage}" alt="Profile photo">`:`<span>GS</span>`;
 $("year").textContent=new Date().getFullYear();
 $("addSkill")?.addEventListener("click",()=>{const s=prompt("Enter a skill:");if(s?.trim()){data.skills.push(s.trim());render()}});
 document.querySelectorAll("[data-remove-skill]").forEach(b=>b.onclick=()=>{data.skills.splice(+b.dataset.removeSkill,1);render()});
 document.querySelectorAll("[data-remove-project]").forEach(b=>b.onclick=()=>{if(confirm("Delete this project?")){data.projects.splice(+b.dataset.removeProject,1);render();saveData()}});
 document.querySelectorAll("[data-remove-certificate]").forEach(b=>b.onclick=()=>{if(confirm("Delete this certificate?")){data.certificates.splice(+b.dataset.removeCertificate,1);render();saveData()}});
}
function collectText(){document.querySelectorAll("[data-field]").forEach(el=>{data[el.dataset.field]=el.innerText.trim()})}
function setEdit(on){editing=on;document.body.classList.toggle("editing",on);$("editToggle").textContent=on?"Exit edit mode":"Edit portfolio";if(!on)collectText();render();if(!on)saveData()}
$("editToggle").onclick=()=>setEdit(!editing);
$("saveBtn").onclick=()=>{collectText();saveData()};
$("profileUploadBtn").onclick=()=>$("profileUpload").click();
$("profileUpload").onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>2*1024*1024){toast("Please choose an image under 2 MB.");return}const r=new FileReader();r.onload=()=>{data.profileImage=r.result;render();saveData()};r.readAsDataURL(f)};
function openItem(type){dialogType=type;$("dialogTitle").textContent=type==="project"?"Add a project":"Add a certificate";$("itemSubmit").textContent=type==="project"?"Add project ↗":"Add certificate ↗";$("itemForm").reset();$("itemDialog").showModal()}
$("addProject").onclick=()=>openItem("project");$("addCertificate").onclick=()=>openItem("certificate");
$("itemForm").onsubmit=e=>{e.preventDefault();const title=$("itemTitle").value.trim(),description=$("itemDescription").value.trim(),link=$("itemLink").value.trim(),file=$("itemFile").files[0];if(!title)return;if(file&&file.size>2*1024*1024){toast("Please choose a file under 2 MB.");return}const finish=asset=>{const item={title,description,link,file:asset||""};(dialogType==="project"?data.projects:data.certificates).unshift(item);$("itemDialog").close();render();saveData()};if(file){const reader=new FileReader();reader.onload=()=>finish(reader.result);reader.readAsDataURL(file)}else finish("")};
$("menuBtn").onclick=()=>$("nav").classList.toggle("open");
$("nav").querySelectorAll("a").forEach(a=>a.onclick=()=>$("nav").classList.remove("open"));
render();