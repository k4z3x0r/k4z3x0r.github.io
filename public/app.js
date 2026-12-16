const $ = id => document.getElementById(id);
const root = "https://github.com/k4z3x0r";
const routes = ["android","ios","drive","vmware","webfilm"];
const params = new URLSearchParams(location.search);
let en = params.get("lang")==="en", data, current;
const t = (vi,eng) => en ? eng : vi;
const esc = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = text => String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
const num = value => value.toLocaleString(en?"en-US":"vi-VN");
const link = (url,label,css="") => '<a class="'+css+'" href="'+esc(url)+'">'+esc(label)+'</a>';
const main = $("main");
const colors=["#94e9b9","#95caff","#efce94","#cab4ff","#ffaeae"];
const paths=[
 "M8 3h8a2 2 0 012 2v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2M11 18h2M9 9l2 2-2 2M13 13h2",
 "M12 2l8 4v5c0 5-4 9-8 11-4-2-8-6-8-11V6zM8 12l3 3 5-6",
 "M3 6h7l2 2h9v11H3zM9 13h7m-3-3 3 3-3 3",
 "M3 4h12v12H3zM9 9h12v12H9z",
 "M3 5h18v14H3zM10 9l5 3-5 3z"
];
function name(i){return ["KazeXor Patches",t("Mạng và DNS trên iOS","iOS networking and DNS"),"GDrive Turbo Copy","VMware Desktop","WebFilm",t("Hồ sơ GitHub","GitHub profile")][i]}
function desc(i){return [
 t("Phân tích bytecode Android, tra cứu bản vá và kết quả thử trên thiết bị.","Android bytecode analysis, patch catalog and physical device test status."),
 t("Tra cứu quy tắc bảo vệ quyền riêng tư, lọc tên miền và định tuyến lưu lượng.","Explore rules for privacy, domain filtering and traffic routing."),
 t("Sao chép thư mục Drive và tiếp tục sau khi gián đoạn.","Copy Drive folders and resume interrupted jobs."),
 t("Đối chiếu bộ cài Workstation và Fusion theo hệ điều hành.","Look up Workstation and Fusion installers by operating system."),
 t("Xem phím tắt và điều kiện hỗ trợ của trình phát video.","Find player shortcuts and browser compatibility notes.")][i]}
function repo(i){return root+"/"+data.projects[i].name}
function title(h,p){return '<div class="title"><h1>'+esc(h)+'</h1><p>'+esc(p)+'</p></div>'}
function input(label){return '<input type="search" id="q" aria-label="'+esc(label)+'" placeholder="'+esc(label)+'">'}
function select(id,label,items){return '<select id="'+id+'" aria-label="'+esc(label)+'"><option value="">'+esc(label)+'</option>'+items.map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join("")+'</select>'}
function list(rows,empty){return rows.join("")||'<p class="empty">'+esc(empty||t("Không tìm thấy kết quả. Thử bỏ bộ lọc hoặc đổi từ khóa.","No matches. Clear a filter or try another keyword."))+'</p>'}
function entry(a,b,side=""){return '<div class="entry"><div><strong>'+a+'</strong>'+(b?'<p>'+b+'</p>':"")+'</div>'+side+'</div>'}
function badge(x){return '<span class="tag">'+esc(x)+'</span>'}
function cards(){
 main.innerHTML='<section class="hero"><div><h1>Nguyễn Ngọc Anh Tú</h1><p>'+t("Mình làm trong lĩnh vực an ninh mạng, tập trung vào phân tích ngược DEX và ELF64, phòng vệ mạng và DNS trên iOS.","I work in cybersecurity, focusing on DEX and ELF64 reverse engineering and on network and DNS defense for iOS.")+'</p><div class="row">'+link(root+"/kazexor-patches/blob/main/research/INDEX.md",t("Ghi chép nghiên cứu","Research notes"),"button")+link(root,"GitHub ↗")+'</div></div></section><div class="row between heading"><h2>'+t("Nghiên cứu và công cụ","Research and tools")+'</h2>'+input(t("Tìm trong 5 dự án","Search 5 projects"))+'</div><div class="list" id="items"></div>';
 function update(){const q=norm($("q").value.trim());$("items").innerHTML=list(routes.map((r,i)=>{
  const d=data.projects[i];
  if(!norm([r,name(i),d.name,desc(i)].join(" ")).includes(q))return "";
  return '<a class="item" href="#'+r+'"><span class="icon" style="--c:'+colors[i]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg></span><div><h3>'+esc(name(i))+'</h3><p>'+esc(desc(i))+'</p></div><span class="meta">'+(d.stable?esc(d.stable.tag):"")+' &nbsp; ☆ '+num(d.stars)+'</span><span class="arrow" aria-hidden="true">›</span></a>'
 }).filter(Boolean))}
 $("q").oninput=update;update()
}
function filterBox(label,options,rows,renderer){
 main.insertAdjacentHTML("beforeend",'<div class="tools">'+input(label)+options+'</div><div class="note result" id="count" aria-live="polite"></div><div id="items"></div><button id="more">'+t("Xem thêm","Show more")+'</button>');
 let limit=35;
 function update(reset=true){
  if(reset)limit=35;
  const q=norm($("q").value.trim()), result=rows.filter(row=>norm(row.search).includes(q)&&row.ok());
  $("count").textContent=num(result.length)+t(" kết quả"," results");
  $("items").innerHTML=list(result.slice(0,limit).map(renderer));
  $("more").hidden=result.length<=limit
 }
 document.querySelectorAll(".tools input,.tools select").forEach(el=>el.oninput=()=>update());
 $("more").onclick=()=>{limit+=35;update(false)};update()
}
function project(i){
 const d=data.projects[i], url=repo(i);
 main.innerHTML=link("#projects",t("‹ Tất cả dự án","‹ All projects"),"back")+title(name(i),desc(i))+'<div class="row">'+link(url,t("Mã nguồn ↗","Source ↗"))+(d.stable?link(d.stable.url,d.stable.tag):"")+link(url+"/issues/new/choose",t("Báo lỗi","Report issue"))+link(url+"/actions",t("Kiểm thử","Checks"))+'</div>';
 if(i===0){
  main.insertAdjacentHTML("beforeend",'<p class="note">'+t("Trạng thái thử máy áp dụng cho phiên bản ứng dụng mục tiêu. Từng tổ hợp bản vá có thể cho kết quả khác.","Device status applies to the target app version. Patch combinations can behave differently.")+'</p>');
  const pick=select("app",t("Mọi ứng dụng","All apps"),Object.entries(data.apps).map(([k,v])=>[k,v[0]]))+select("test",t("Mọi trạng thái","All statuses"),[["yes",t("Đã thử trên máy","Device tested")],["no",t("Chưa xác nhận","Unconfirmed")]]);
  const rows=data.patches.map(([title,keys,category])=>({title,keys,category,search:[title,category,...keys.flatMap(k=>[k,...data.apps[k].slice(0,2)])].join(" "),ok:()=>!$("app").value&&!$("test").value||keys.some(match)}));
  function match(k){return (!$("app").value||k===$("app").value)&&(!$("test").value||data.apps[k][2]===($("test").value==="yes"))}
  filterBox(t("Tên bản vá, gói hoặc phiên bản","Patch, package or version"),pick,rows,r=>entry(esc(r.title),r.keys.filter(match).map(k=>{
   const [app,ver,verified]=data.apps[k];return esc(app+" · "+ver+" · "+(verified?t("Đã thử trên máy","Device tested"):t("Chưa xác nhận trên máy","Device testing unconfirmed")))
  }).join("<br>")||t("Chưa có phiên bản đối chiếu","No version mapped"),'<small>'+esc(r.category)+'</small>'))
 }
 if(i===1){
  const explain={Ads:t("Quảng cáo","Advertising"),Tracking:t("Theo dõi","Tracking"),Gambling:t("Cờ bạc","Gambling"),Banking_VN:t("Ngân hàng Việt Nam","Vietnamese banking"),Direct:t("Kết nối trực tiếp","Direct connections"),Gaming_Direct:t("Trò chơi","Gaming"),Streaming_Proxy:t("Phát trực tuyến","Streaming"),AI_Proxy:"AI",Proxy:"Proxy"};
  main.insertAdjacentHTML("beforeend",'<p>'+link(url+"/blob/master/Rules/README.md",t("Nguồn và chú thích quy tắc","Rule sources and notes"))+'</p>');
  filterBox(t("Tìm quy tắc","Find rules"),select("kind",t("Mọi chính sách","All policies"),["DIRECT","REJECT","PROXY"].map(x=>[x,x])),data.rules.map(([file,policy,count])=>{const purpose=explain[file.split(".")[0]]||"";return {file,policy,count,purpose,search:[file,policy,purpose].join(" "),ok:()=>!$("kind").value||$("kind").value===policy}}),r=>entry(link(url+"/blob/master/Rules/"+r.file,r.file),esc(r.purpose+" · "+r.count+t(" quy tắc"," rules")),badge(r.policy)))
 }
 if(i===2){
  main.insertAdjacentHTML("beforeend",'<video controls preload="metadata" playsinline aria-label="GDrive Turbo Copy" src="preview.mp4"></video><p>'+t("Minh họa ngoại tuyến với dữ liệu mẫu. Điền thư mục nguồn và đích, chọn Dry-Run Preview rồi kiểm tra lại trước khi đưa vào hàng đợi.","Offline demonstration using sample data. Enter source and destination, select Dry-Run Preview and review the settings before queuing.")+'</p><h2>'+t("Tiếp tục sau gián đoạn","Resuming a job")+'</h2><p>'+t("Trong mô phỏng 200 tệp, số lần liệt kê giảm từ 44 xuống 6 khi bỏ qua 19 thư mục đã xong. Nếu nguồn có thể thay đổi, hãy quét lại để tránh bỏ sót tệp mới.","In a simulated 200-file job, skipping 19 completed folders reduced listing calls from 44 to 6. Rescan if new files might have been added.")+'</p>'+link(url+"/blob/main/docs/benchmark.md",t("Xem phương pháp đo","View benchmark method"))+'<p>'+link(url+"#troubleshooting",t("Xử lý sự cố","Troubleshooting"))+'</p>')
 }
 if(i===3){
  main.insertAdjacentHTML("beforeend",'<p>'+link("https://support.broadcom.com/",t("Nguồn chính thức của Broadcom","Broadcom support"))+' · '+link(url+"/blob/main/scripts/SHA256SUMS",t("Danh sách SHA-256","SHA-256 list"))+'</p>');
  filterBox(t("Tên tệp, số bản dựng hoặc SHA-256","File, build or SHA-256"),select("os",t("Mọi hệ điều hành","All platforms"),["Windows","Linux","macOS"].map(x=>[x,x])),data.hashes.map(([sha,file])=>{const os=file.endsWith(".exe")?"Windows":file.endsWith(".dmg")?"macOS":"Linux";return {sha,file,os,search:[sha,file,os].join(" "),ok:()=>!$("os").value||$("os").value===os}}),r=>entry(esc(r.file),r.sha?'<code>'+esc(r.sha)+'</code>':t("Chưa có mã SHA-256 trong danh sách. Hãy kiểm tra với nhà phát hành.","No SHA-256 listed. Check with the publisher."),badge(r.os)))
 }
 if(i===4){
  main.insertAdjacentHTML("beforeend",'<p>'+t("Tùy thuộc vào trình duyệt và trình phát. Hãy đưa tiêu điểm trở lại video sau khi nhập văn bản.","Support depends on the browser and player. Refocus the video after typing.")+'</p>'+[["← / →",t("Tua 5 giây","Seek 5 seconds")],["↑ / ↓",t("Điều chỉnh âm lượng","Adjust volume")],["F",t("Toàn màn hình","Fullscreen")],["P",t("Cửa sổ nổi nếu được hỗ trợ","Picture-in-picture if supported")],["M",t("Bật hoặc tắt tiếng","Toggle mute")]].map(([k,a])=>entry(a,"",'<kbd class="key">'+k+'</kbd>')).join("")+'<p class="note">'+t("Kết quả kiểm thử tự động không xác nhận mọi trình duyệt. Không gửi cookie hoặc liên kết phát riêng tư khi báo lỗi.","Automated checks do not cover every browser. Keep cookies and private media links out of issue reports.")+'</p>')
 }
}
function docs(){
 main.innerHTML=title(t("Tài liệu","Documentation"),t("Tìm hướng dẫn, thông tin phiên bản và cách báo lỗi.","Find guides, version information and support."));
 const rows=routes.flatMap((route,i)=>[[name(i),desc(i),"#"+route],[t("Hướng dẫn","README"),name(i),repo(i)+"#readme"],[t("Bảo mật","Security"),name(i),repo(i)+"/security/policy"],[t("Đóng góp","Contributing"),name(i),repo(i)+"/blob/"+data.projects[i].branch+"/"+(i===0?".github/":"")+"CONTRIBUTING.md"]]);
 rows.push([t("Tiếp tục sao chép","Resume copies"),"GDrive Turbo Copy",repo(2)+"/blob/main/docs/fast-resume-skip-completed.md"],[t("Kết quả đo","Benchmark"),"GDrive Turbo Copy",repo(2)+"/blob/main/docs/benchmark.md"],[t("Kiểm tra tệp tải về","Verify downloads"),"KazeXor Patches",repo(0)+"/blob/main/docs/PATCHES.md"],[t("Quy tắc DNS","DNS rules"),"iOS",repo(1)+"/blob/master/Rules/README.md"]);
 filterBox(t("Tìm tài liệu, ví dụ DNS","Search docs, e.g. DNS"),"",rows.map(([a,b,u])=>({a,b,u,search:a+" "+b,ok:()=>true})),r=>entry(link(r.u,r.a),esc(r.b)))
}
function releases(){
 main.innerHTML=title(t("Bản phát hành","Releases"),t("Tối đa 5 bản gần đây của mỗi dự án. Ngày phát hành tính theo UTC.","Up to five recent releases per project. Dates are in UTC."));
 const rows=data.projects.flatMap((p,i)=>p.releases.map(r=>({...r,i,search:name(i)+" "+r.tag,ok:()=>!$("channel").value||$("channel").value===(r.preview?"dev":"stable")}))).sort((a,b)=>b.date.localeCompare(a.date));
 filterBox(t("Tìm dự án hoặc phiên bản","Project or version"),select("channel",t("Mọi phiên bản","All releases"),[["stable",t("Ổn định","Stable")],["dev",t("Thử nghiệm","Preview")]]),rows,r=>entry(link(r.url,name(r.i)+" · "+r.tag),esc(r.date),badge(r.preview?t("Thử nghiệm","Preview"):t("Ổn định","Stable"))))
}
function stats(){
 main.innerHTML=title(t("Thống kê dự án","Project statistics"),t("Tổng hợp năm dự án và kho hồ sơ. Lượt tải chỉ tính tệp đính kèm bản phát hành.","Five projects and the profile repository. Downloads count release assets only."))+'<div class="windows">'+[7,30,90].map(d=>'<button data-days="'+d+'">'+d+t(" ngày"," days")+'</button>').join("")+'</div><div id="charts"></div>';
 function chart(days){
  document.querySelectorAll("[data-days]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.days===days));
  const end=Date.parse(data.history.at(-1)[0]), h=data.history.filter(r=>end-Date.parse(r[0])<days*86400000),start=Date.parse(h[0][0]);
  $("charts").innerHTML='<p class="note">'+h.length+t(" ngày có dữ liệu. Chỉ hiển thị các lần ghi nhận thực tế."," recorded days. Only observed snapshots are shown.")+'</p><div class="twocol">'+[1,2].map(i=>{
   const label=i===1?t("Sao GitHub","GitHub stars"):t("Lượt tải","Downloads");
   const vals=h.map(r=>r[i]),min=Math.min(...vals),range=Math.max(...vals)-min,delta=vals.at(-1)-vals[0];
   const points=h.map(r=>[10+480*(Date.parse(r[0])-start)/(end-start||1),range?146-132*(r[i]-min)/range:80]);
   return '<section class="chart"><div class="row between"><h3>'+label+'</h3><b>'+num(vals.at(-1))+'</b></div><small>'+t("Thay đổi trong dữ liệu hiện có","Change over available data")+' '+(delta>0?"+":"")+num(delta)+'</small><svg viewBox="0 0 500 160" preserveAspectRatio="none" aria-hidden="true"><path d="M10 14H490M10 80H490M10 146H490" stroke="var(--line)"/><polyline fill="none" stroke="var(--accent)" vector-effect="non-scaling-stroke" stroke-width="2.5" points="'+points.join(" ")+'"/>'+points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="var(--accent)"/>').join("")+'</svg><div class="row between note"><span>'+esc(h[0][0])+'</span><span>'+esc(h.at(-1)[0])+'</span></div></section>'
  }).join("")+'</div><details><summary>'+t("Số liệu từng ngày","Daily observations")+'</summary>'+h.slice().reverse().map(r=>entry(esc(r[0]),num(r[1])+t(" sao · "," stars · ")+num(r[2])+t(" lượt tải"," downloads"))).join("")+'</details>'
 }
 document.querySelectorAll("[data-days]").forEach(b=>b.onclick=()=>chart(+b.dataset.days));chart(7)
}
function render(){
 if(!data)return;
 const view=location.hash.slice(1),pages={projects:cards,docs,releases,stats};
 const labels={projects:t("Dự án","Projects"),docs:t("Tài liệu","Docs"),releases:t("Phát hành","Releases"),stats:t("Thống kê","Stats")};
 const i=routes.indexOf(view);
 current=Object.hasOwn(pages,view)?view:"projects";
 document.documentElement.lang=en?"en":"vi";$("language").textContent=t("English","Tiếng Việt");$("language").lang=t("en","vi");$("theme").ariaLabel=t("Đổi giao diện","Switch theme");
 document.title=(i>=0?name(i):current==="projects"?t("Nguyễn Ngọc Anh Tú · An ninh mạng","Nguyễn Ngọc Anh Tú · Cybersecurity"):labels[current])+" · K4Z3X0R";
 document.querySelector("nav").innerHTML=Object.entries(labels).map(([k,v])=>'<a href="#'+k+'" aria-current="'+(k===current)+'">'+v+'</a>').join("");
 if(i>=0)project(i);else pages[current]();
 document.querySelector("footer").innerHTML='<span>'+t("Cập nhật ","Updated ")+new Date(data.updated).toLocaleString(en?"en-GB":"vi-VN",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Ho_Chi_Minh"})+' (UTC+7)</span>'+link(root+"/k4z3x0r.github.io",t("Mã nguồn website ↗","Website source ↗"));
 window.scrollTo(0,0)
}
$("language").onclick=()=>{en=!en;history.replaceState(null,"",location.pathname+(en?"?lang=en":"")+location.hash);render()};
$("theme").onclick=()=>{const light=document.documentElement.classList.toggle("light");$("theme").textContent=light?"☾":"☼";try{localStorage.setItem("light",light?"1":"0")}catch{}};
try{if(localStorage.getItem("light")==="1")$("theme").click()}catch{}
window.addEventListener("hashchange",render);
fetch("data.json").then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(value=>{data=value;render()}).catch(()=>{main.innerHTML=title("Nguyễn Ngọc Anh Tú",t("Chưa tải được danh mục. Xem dự án trực tiếp trên GitHub.","Catalog unavailable. View projects on GitHub."))+link(root,"GitHub ↗")});
