const STORAGE_KEY = "campusOS_data_v1";

const seedData = {
  students: [
    {id:1,name:"Aarav Sharma",roll:"CS2024001",course:"B.Tech CSE",year:"3rd Year",email:"aarav@example.com",status:"Active"},
    {id:2,name:"Ananya Verma",roll:"CS2024002",course:"B.Tech CSE",year:"2nd Year",email:"ananya@example.com",status:"Active"},
    {id:3,name:"Rohan Singh",roll:"EC2024015",course:"B.Tech ECE",year:"3rd Year",email:"rohan@example.com",status:"Active"},
    {id:4,name:"Meera Gupta",roll:"IT2024021",course:"B.Tech IT",year:"1st Year",email:"meera@example.com",status:"Active"},
    {id:5,name:"Kabir Khan",roll:"ME2024032",course:"B.Tech ME",year:"4th Year",email:"kabir@example.com",status:"Inactive"}
  ],
  faculty: [
    {id:1,name:"Dr. Neha Kapoor",department:"Computer Science",email:"neha.k@example.com",phone:"9876543210",status:"Active"},
    {id:2,name:"Prof. Amit Verma",department:"Electronics",email:"amit.v@example.com",phone:"9876543211",status:"Active"},
    {id:3,name:"Dr. Pooja Rao",department:"Mathematics",email:"pooja.r@example.com",phone:"9876543212",status:"Active"}
  ],
  attendance: [
    {id:1,date:new Date().toISOString().slice(0,10),student:"Aarav Sharma",roll:"CS2024001",course:"B.Tech CSE",status:"Present"},
    {id:2,date:new Date().toISOString().slice(0,10),student:"Ananya Verma",roll:"CS2024002",course:"B.Tech CSE",status:"Present"},
    {id:3,date:new Date().toISOString().slice(0,10),student:"Rohan Singh",roll:"EC2024015",course:"B.Tech ECE",status:"Absent"},
    {id:4,date:new Date().toISOString().slice(0,10),student:"Meera Gupta",roll:"IT2024021",course:"B.Tech IT",status:"Present"}
  ],
  notices: [
    {id:1,title:"Mid-semester examination schedule",category:"Examination",date:"2026-12-15",body:"The mid-semester examination timetable has been published. Students should check their department notice board for details.",status:"Published"},
    {id:2,title:"Library hours extended",category:"General",date:"2026-12-12",body:"The central library will remain open until 7:00 PM during the preparation period.",status:"Published"},
    {id:3,title:"Project review registration",category:"Academic",date:"2026-12-10",body:"Final-year project teams should register for their next review with their project coordinators.",status:"Published"}
  ],
  events: [
    {id:1,title:"Annual TechFest",date:"2026-12-22",time:"10:00",venue:"Main Auditorium",category:"Technical",description:"A campus-wide celebration of technology, innovation and student projects."},
    {id:2,title:"Code Sprint",date:"2026-12-27",time:"09:30",venue:"Computer Lab 2",category:"Competition",description:"A timed coding challenge for students across all departments."},
    {id:3,title:"Cultural Evening",date:"2027-01-05",time:"17:00",venue:"Open Air Theatre",category:"Cultural",description:"Music, dance and performances by student clubs."}
  ],
  assignments: [
    {id:1,title:"Database design case study",subject:"DBMS",faculty:"Dr. Neha Kapoor",due:"2026-12-24",description:"Create an ER diagram and normalized relational schema for a campus library."},
    {id:2,title:"Responsive landing page",subject:"Web Technology",faculty:"Prof. Amit Verma",due:"2026-12-28",description:"Build a responsive landing page using HTML, CSS and JavaScript."},
    {id:3,title:"Probability problem set",subject:"Mathematics",faculty:"Dr. Pooja Rao",due:"2027-01-02",description:"Solve the assigned problems and submit a neatly formatted PDF."}
  ],
  feedback: [
    {id:1,name:"Ananya Verma",subject:"Library facilities",message:"The extended library hours are helpful. It would be great to add a few more charging points.",date:"2026-12-14"},
    {id:2,name:"Rohan Singh",subject:"Campus transport",message:"Please consider adding one more evening shuttle service.",date:"2026-12-13"}
  ]
};

let data = loadData();
if (!Array.isArray(data.timetable)) {
  data.timetable = [
    {id:1,day:"Monday",subject:"Data Structures",start:"09:00",end:"10:00",room:"CS-301"},
    {id:2,day:"Monday",subject:"Database Systems",start:"10:15",end:"11:15",room:"CS-302"},
    {id:3,day:"Tuesday",subject:"Web Technology",start:"12:00",end:"13:00",room:"CS-303"},
    {id:4,day:"Wednesday",subject:"Computer Networks",start:"14:00",end:"15:00",room:"CS-304"},
    {id:5,day:"Thursday",subject:"Lab / Tutorial",start:"15:15",end:"16:15",room:"CS-LAB"}
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
let activePage = "dashboard";
let currentSearch = "";

function loadData(){
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : structuredClone(seedData); }
  catch(e){ return structuredClone(seedData); }
}
function saveData(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function escapeHTML(value=""){ return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function initials(name=""){ return name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase(); }
function fmtDate(value){ if(!value) return "—"; const d=new Date(value+"T00:00:00"); return d.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}); }
function toast(message){ const el=document.getElementById("toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2500); }
function setPage(page){
  activePage=page; currentSearch=""; document.getElementById("globalSearch").value="";
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  document.getElementById("breadcrumbPage").textContent=page[0].toUpperCase()+page.slice(1);
  document.getElementById("sidebar").classList.remove("open");
  renderPage();
}
function heading(title,subtitle,actionLabel,actionFn="openCreateModal"){
  return `<div class="page-heading"><div><div class="eyebrow">CAMPUS MANAGEMENT</div><h1>${title}</h1><p>${subtitle}</p></div><div class="heading-actions">${actionLabel?`<button class="btn btn-primary" onclick="${actionFn}()">＋ ${actionLabel}</button>`:""}</div></div>`;
}
function stat(label,value,icon,color,foot){return `<div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${color}">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></div>`;}
function panelHeader(title,subtitle="",link=""){return `<div class="panel-header"><div><h3>${title}</h3>${subtitle?`<p>${subtitle}</p>`:""}</div>${link?`<button class="panel-link" onclick="setPage('${link.toLowerCase()}')">View all →</button>`:""}</div>`;}
function filtered(items,keys){if(!currentSearch)return items;const q=currentSearch.toLowerCase();return items.filter(x=>keys.some(k=>String(x[k]||"").toLowerCase().includes(q)));}
function renderPage(){
  const root=document.getElementById("pageRoot");
  const renderers={dashboard:renderDashboard,students:renderStudents,faculty:renderFaculty,attendance:renderAttendance,notices:renderNotices,events:renderEvents,timetable:renderTimetable,assignments:renderAssignments,feedback:renderFeedback};
  root.innerHTML=(renderers[activePage]||renderDashboard)();
  document.getElementById("studentNavCount").textContent=data.students.length;
}
function renderDashboard(){
  const present=data.attendance.filter(a=>a.date===new Date().toISOString().slice(0,10)&&a.status==="Present").length;
  const attendanceRate=data.attendance.length?Math.round(data.attendance.filter(a=>a.status==="Present").length/data.attendance.length*100):0;
  const recent=data.notices.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
  const events=data.events.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
  const students=data.students.slice(0,4);
  return `${heading("Good morning, Admin","Here’s what’s happening across your campus today.", "Add student")}
  <div class="stats-grid">
    ${stat("Total students",data.students.length,"♙","purple",'<span class="positive">Live</span> · Enrolled records')}
    ${stat("Faculty members",data.faculty.length,"♧","green","Across all departments")}
    ${stat("Present today",present,"◷","orange","Based on today’s records")}
    ${stat("Overall attendance",attendanceRate+"%","▤","blue","Across saved attendance")}
  </div>
  <div class="dashboard-grid">
    <section class="panel">${panelHeader("Attendance overview","Attendance records in your demo dataset")}
      <div class="chart-wrap"><svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Attendance trend chart">
        <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#777df0" stop-opacity=".22"/><stop offset="100%" stop-color="#777df0" stop-opacity="0"/></linearGradient></defs>
        ${[30,70,110,150].map(y=>`<line class="chart-grid" x1="35" y1="${y}" x2="580" y2="${y}"/>`).join("")}
        <path class="chart-area" d="M35 125 C90 110 105 75 145 87 S215 130 255 90 S330 53 365 72 S430 100 470 55 S540 45 580 30 L580 160 L35 160 Z"/>
        <path class="chart-line" d="M35 125 C90 110 105 75 145 87 S215 130 255 90 S330 53 365 72 S430 100 470 55 S540 45 580 30"/>
        ${[[35,125],[145,87],[255,90],[365,72],[470,55],[580,30]].map(([x,y])=>`<circle class="chart-dot" cx="${x}" cy="${y}" r="4"/>`).join("")}
        ${["Mon","Tue","Wed","Thu","Fri","Sat"].map((d,i)=>`<text class="chart-label" x="${35+i*109}" y="181" text-anchor="middle">${d}</text>`).join("")}
      </svg></div>
    </section>
    <section class="panel">${panelHeader("Recent activity","Latest campus updates")}
      <div class="activity-list">
        <div class="activity-item"><span class="activity-dot" style="background:#777df0"></span><div><strong>${data.students.length} student records available</strong><p>Student directory is up to date.</p></div><time>Now</time></div>
        <div class="activity-item"><span class="activity-dot" style="background:#32a27e"></span><div><strong>${data.notices.length} notices published</strong><p>Latest campus announcements.</p></div><time>Today</time></div>
        <div class="activity-item"><span class="activity-dot" style="background:#e1a04e"></span><div><strong>${data.events.length} events scheduled</strong><p>Upcoming campus activities.</p></div><time>Upcoming</time></div>
      </div>
    </section>
  </div>
  <div class="bottom-grid">
    <section class="panel">${panelHeader("Recently added students","Student directory snapshot","students")}
      <div class="table-wrap"><table><thead><tr><th>Student</th><th>Roll number</th><th>Course</th><th>Status</th></tr></thead><tbody>
      ${students.map(s=>`<tr><td><div class="person-cell"><div class="avatar avatar-blue">${initials(s.name)}</div><strong>${escapeHTML(s.name)}</strong></div></td><td>${escapeHTML(s.roll)}</td><td>${escapeHTML(s.course)}</td><td><span class="status ${s.status.toLowerCase()}">${s.status}</span></td></tr>`).join("")||`<tr><td colspan="4" class="empty-state">No students added yet.</td></tr>`}
      </tbody></table></div>
    </section>
    <section class="panel">${panelHeader("Upcoming events","What’s next on campus","events")}
      <div class="quick-events">${events.map(e=>{const d=new Date(e.date+"T00:00:00");return `<div class="event-mini"><div class="date-tile"><b>${d.getDate()}</b><span>${d.toLocaleString("en",{month:"short"})}</span></div><div><strong>${escapeHTML(e.title)}</strong><p>${fmtDate(e.date)} · ${escapeHTML(e.venue)}</p></div></div>`}).join("")||`<div class="empty-state">No upcoming events.</div>`}</div>
    </section>
  </div>`;
}
function tablePage(title,subtitle,action,columns,rows,empty="No records found."){
 return `${heading(title,subtitle,action)}<div class="toolbar"><input class="filter-input" id="pageFilter" placeholder="Filter this list..." oninput="filterVisibleRows(this.value)"><span class="eyebrow">${rows.length} RECORD${rows.length===1?"":"S"}</span></div><div class="table-panel"><div class="table-wrap"><table><thead><tr>${columns.map(c=>`<th>${c.label}</th>`).join("")}<th>ACTIONS</th></tr></thead><tbody id="tableBody">${rows.map(r=>`<tr data-search="${escapeHTML(r.search)}">${r.cells.map(c=>`<td>${c}</td>`).join("")}<td><button class="tiny-action" onclick="editRecord('${activePage}',${r.id})">Edit</button><button class="tiny-action" onclick="deleteRecord('${activePage}',${r.id})">Delete</button></td></tr>`).join("")||`<tr><td colspan="${columns.length+1}" class="empty-state">${empty}</td></tr>`}</tbody></table></div><div class="table-footer"><span>Showing ${rows.length} records</span><span>Demo data is saved in this browser</span></div></div>`;
}
function renderStudents(){
 const rows=filtered(data.students,["name","roll","course","email"]).map(s=>({id:s.id,search:[s.name,s.roll,s.course,s.email].join(" "),cells:[`<div class="person-cell"><div class="avatar avatar-blue">${initials(s.name)}</div><strong>${escapeHTML(s.name)}</strong></div>`,escapeHTML(s.roll),escapeHTML(s.course),escapeHTML(s.year),escapeHTML(s.email),`<span class="status ${s.status.toLowerCase()}">${s.status}</span>`]}));
 return tablePage("Students","Manage student profiles, enrolment details and academic records.","Add student",[{label:"Student"},{label:"Roll number"},{label:"Course"},{label:"Year"},{label:"Email"},{label:"Status"}],rows);
}
function renderFaculty(){
 const rows=filtered(data.faculty,["name","department","email"]).map(f=>({id:f.id,search:[f.name,f.department,f.email].join(" "),cells:[`<div class="person-cell"><div class="avatar avatar-purple">${initials(f.name)}</div><strong>${escapeHTML(f.name)}</strong></div>`,escapeHTML(f.department),escapeHTML(f.email),escapeHTML(f.phone),`<span class="status ${f.status.toLowerCase()}">${f.status}</span>`]}));
 return tablePage("Faculty","Maintain faculty profiles and department information.","Add faculty",[{label:"Faculty member"},{label:"Department"},{label:"Email"},{label:"Phone"},{label:"Status"}],rows);
}
function renderAttendance(){
 const rows=filtered(data.attendance,["student","roll","course","date","status"]).slice().sort((a,b)=>b.date.localeCompare(a.date)).map(a=>({id:a.id,search:[a.student,a.roll,a.course,a.date,a.status].join(" "),cells:[fmtDate(a.date),`<strong>${escapeHTML(a.student)}</strong>`,escapeHTML(a.roll),escapeHTML(a.course),`<span class="status ${a.status.toLowerCase()}">${a.status}</span>`]}));
 return `${heading("Attendance","Record and review daily student attendance.","Mark attendance")}<div class="stats-grid">${stat("Total records",data.attendance.length,"▤","purple","Saved attendance entries")}${stat("Present",data.attendance.filter(a=>a.status==="Present").length,"✓","green","All recorded days")}${stat("Absent",data.attendance.filter(a=>a.status==="Absent").length,"×","orange","All recorded days")}${stat("Attendance rate",(data.attendance.length?Math.round(data.attendance.filter(a=>a.status==="Present").length/data.attendance.length*100):0)+"%","◷","blue","Based on saved records")}</div><div class="toolbar"><input class="filter-input" placeholder="Filter attendance..." oninput="filterVisibleRows(this.value)"><span class="eyebrow">${rows.length} RECORDS</span></div><div class="table-panel"><div class="table-wrap"><table><thead><tr><th>Date</th><th>Student</th><th>Roll number</th><th>Course</th><th>Status</th><th>Actions</th></tr></thead><tbody id="tableBody">${rows.map(r=>`<tr data-search="${escapeHTML(r.search)}">${r.cells.map(c=>`<td>${c}</td>`).join("")}<td><button class="tiny-action" onclick="editRecord('attendance',${r.id})">Edit</button><button class="tiny-action" onclick="deleteRecord('attendance',${r.id})">Delete</button></td></tr>`).join("")||`<tr><td colspan="6" class="empty-state">No attendance records yet.</td></tr>`}</tbody></table></div><div class="table-footer"><span>Showing ${rows.length} records</span><span>Use “Mark attendance” to add a record</span></div></div>`;
}
function renderNotices(){
 const items=filtered(data.notices,["title","category","body"]);
 return `${heading("Campus notices","Publish announcements and keep everyone informed.","Create notice")}<div class="notice-grid">${items.map(n=>`<article class="content-card"><div class="content-card-top"><span class="tag ${n.category==="Examination"?"orange":""}">${escapeHTML(n.category)}</span><span class="status ${n.status.toLowerCase()}">${n.status}</span></div><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.body)}</p><div class="card-meta"><span>Published ${fmtDate(n.date)}</span><div class="card-actions"><button class="tiny-action" onclick="editRecord('notices',${n.id})">Edit</button><button class="tiny-action" onclick="deleteRecord('notices',${n.id})">Delete</button></div></div></article>`).join("")||`<div class="empty-state">No notices available.</div>`}</div>`;
}
function renderEvents(){
 const items=filtered(data.events,["title","venue","category","description"]).slice().sort((a,b)=>a.date.localeCompare(b.date));
 return `${heading("Campus events","Plan activities, competitions and campus celebrations.","Add event")}<div class="event-grid">${items.map(e=>{const d=new Date(e.date+"T00:00:00");return `<article class="content-card"><div class="content-card-top"><span class="tag green">${escapeHTML(e.category)}</span><span class="eyebrow">${fmtDate(e.date)}</span></div><h3>${escapeHTML(e.title)}</h3><p>${escapeHTML(e.description)}</p><div class="card-meta"><span>${escapeHTML(e.time)} · ${escapeHTML(e.venue)}</span><div class="card-actions"><button class="tiny-action" onclick="editRecord('events',${e.id})">Edit</button><button class="tiny-action" onclick="deleteRecord('events',${e.id})">Delete</button></div></div></article>`}).join("")||`<div class="empty-state">No events scheduled.</div>`}</div>`;
}
function renderTimetable(){
 const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
 const entries=filtered(data.timetable,["day","subject","room"]).slice().sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||a.start.localeCompare(b.start));
 return `${heading("Class timetable","Create, edit and remove classes in your weekly schedule.","Add class")}<div class="panel timetable-panel"><div class="panel-header"><div><h3>Weekly schedule</h3><p>Your timetable entries are saved in this browser.</p></div><span class="tag">WEEKLY</span></div><div class="timetable-list">${days.map(day=>{
  const classes=entries.filter(c=>c.day===day);
  return `<section class="timetable-day"><h3>${day}</h3><div class="timetable-classes">${classes.map(c=>`<article class="class-block"><div class="class-details"><strong>${escapeHTML(c.subject)}</strong><span>${escapeHTML(c.start)} – ${escapeHTML(c.end)}</span><span>${escapeHTML(c.room)}</span></div><div class="card-actions"><button class="tiny-action" onclick="editRecord('timetable',${c.id})">Edit</button><button class="tiny-action" onclick="deleteRecord('timetable',${c.id})">Delete</button></div></article>`).join("")||`<p class="day-empty">No classes scheduled.</p>`}</div></section>`;
 }).join("")}</div></div><p class="stat-foot">Tip: Select “Add class” to enter your own college timetable.</p>`;
}
function renderAssignments(){
 const items=filtered(data.assignments,["title","subject","faculty","description"]);
 return `${heading("Assignments","Create assignments and track submission deadlines.","Add assignment")}<div class="assignment-grid">${items.map(a=>`<article class="content-card"><div class="content-card-top"><span class="tag">${escapeHTML(a.subject)}</span><span class="status ${new Date(a.due+"T00:00:00")<new Date()?"closed":"upcoming"}">${new Date(a.due+"T00:00:00")<new Date()?"Past due":"Upcoming"}</span></div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.description)}</p><div class="card-meta"><span>Due ${fmtDate(a.due)}<br>By ${escapeHTML(a.faculty)}</span><div class="card-actions"><button class="tiny-action" onclick="editRecord('assignments',${a.id})">Edit</button><button class="tiny-action" onclick="deleteRecord('assignments',${a.id})">Delete</button></div></div></article>`).join("")||`<div class="empty-state">No assignments available.</div>`}</div>`;
}
function renderFeedback(){
 const items=filtered(data.feedback,["name","subject","message"]);
 return `${heading("Student feedback","Read suggestions and feedback submitted by students.","Add feedback")}<div class="feedback-list">${items.map(f=>`<article class="feedback-item"><div class="avatar avatar-purple">${initials(f.name)}</div><div><strong>${escapeHTML(f.subject)}</strong><p>${escapeHTML(f.message)}</p><small>${escapeHTML(f.name)} · ${fmtDate(f.date)}</small></div><button class="tiny-action" onclick="deleteRecord('feedback',${f.id})">Delete</button></article>`).join("")||`<div class="empty-state">No feedback submitted.</div>`}</div>`;
}
function filterVisibleRows(value){const q=value.toLowerCase();document.querySelectorAll("#tableBody tr[data-search]").forEach(row=>row.style.display=row.dataset.search.toLowerCase().includes(q)?"":"none");}

const schemas={
 students:{title:"Add student",fields:[["name","Full name","text",true],["roll","Roll number","text",true],["course","Course","text",true],["year","Academic year","select",true,["1st Year","2nd Year","3rd Year","4th Year"]],["email","Email address","email",true],["status","Status","select",true,["Active","Inactive"]]]},
 faculty:{title:"Add faculty member",fields:[["name","Full name","text",true],["department","Department","text",true],["email","Email address","email",true],["phone","Phone number","tel",false],["status","Status","select",true,["Active","Inactive"]]]},
 timetable:{title:"Add timetable class",fields:[["day","Day","select",true,["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]],["subject","Subject / class","text",true],["start","Start time","time",true],["end","End time","time",true],["room","Room / class code","text",true]]},
 attendance:{title:"Mark attendance",fields:[["date","Date","date",true],["student","Student name","text",true],["roll","Roll number","text",true],["course","Course","text",true],["status","Attendance status","select",true,["Present","Absent"]]]},
 notices:{title:"Create notice",fields:[["title","Notice title","text",true],["category","Category","select",true,["General","Academic","Examination","Event"]],["date","Publish date","date",true],["status","Status","select",true,["Published","Pending"]],["body","Notice details","textarea",true]]},
 events:{title:"Add campus event",fields:[["title","Event title","text",true],["date","Event date","date",true],["time","Start time","time",true],["venue","Venue","text",true],["category","Category","select",true,["Technical","Cultural","Competition","Sports","Other"]],["description","Description","textarea",true]]},
 assignments:{title:"Add assignment",fields:[["title","Assignment title","text",true],["subject","Subject","text",true],["faculty","Assigned by","text",true],["due","Due date","date",true],["description","Instructions","textarea",true]]},
 feedback:{title:"Add feedback",fields:[["name","Student name","text",true],["subject","Subject","text",true],["date","Date","date",true],["message","Feedback message","textarea",true]]}
};
let editingId=null;
function openCreateModal(){
 const type=activePage==="dashboard"?"students":activePage;
 if(!schemas[type]){toast("Adding records is not available on this page.");return;}
 openModal(type,null);
}
function openModal(type,record){
 const schema=schemas[type];editingId=record?record.id:null;
 document.getElementById("modalEyebrow").textContent=record?"UPDATE RECORD":"CREATE NEW";
 document.getElementById("modalTitle").textContent=record?"Edit "+(type==="timetable"?"class":type.slice(0,-1)):schema.title;
 document.getElementById("formFields").innerHTML=schema.fields.map(([key,label,kind,required,options])=>{
  const value=record?.[key]??(kind==="date"?new Date().toISOString().slice(0,10):"");
  let control="";
  if(kind==="select")control=`<select name="${key}" ${required?"required":""}>${options.map(o=>`<option ${value===o?"selected":""}>${o}</option>`).join("")}</select>`;
  else if(kind==="textarea")control=`<textarea name="${key}" ${required?"required":""}>${escapeHTML(value)}</textarea>`;
  else control=`<input name="${key}" type="${kind}" value="${escapeHTML(value)}" ${required?"required":""} ${kind==="email"?'placeholder="name@example.com"':""}>`;
  return `<div class="field ${kind==="textarea"?"full":""}"><label>${label}${required?" *":""}</label>${control}</div>`;
 }).join("");
 document.getElementById("saveRecord").innerHTML=record?"Save changes <span>→</span>":"Save record <span>→</span>";
 document.getElementById("modalBackdrop").classList.add("show");
 document.getElementById("modalBackdrop").setAttribute("aria-hidden","false");
 document.querySelector("#formFields input, #formFields select, #formFields textarea")?.focus();
 window.currentModalType=type;
}
function closeModal(){document.getElementById("modalBackdrop").classList.remove("show");document.getElementById("modalBackdrop").setAttribute("aria-hidden","true");editingId=null;}
function editRecord(type,id){const record=data[type].find(x=>x.id===id);if(record)openModal(type,record);}
function deleteRecord(type,id){
 const record=data[type].find(x=>x.id===id);if(!record)return;
 if(!confirm(`Delete this ${type.slice(0,-1)} record? This cannot be undone.`))return;
 data[type]=data[type].filter(x=>x.id!==id);saveData();renderPage();toast("Record deleted.");
}
document.getElementById("recordForm").addEventListener("submit",e=>{
 e.preventDefault();const type=window.currentModalType;const form=new FormData(e.target);const record=Object.fromEntries(form.entries());
 if(type==="students" && data.students.some(x=>x.roll.toLowerCase()===record.roll.toLowerCase()&&x.id!==editingId)){toast("A student with this roll number already exists.");return;}
 const wasEditing=editingId!==null;
 if(wasEditing){const index=data[type].findIndex(x=>x.id===editingId);if(index!==-1)data[type][index]={...data[type][index],...record};}
 else{record.id=Math.max(0,...data[type].map(x=>Number(x.id)||0))+1;data[type].unshift(record);}
 saveData();closeModal();renderPage();toast(wasEditing?"Changes saved successfully.":"New record added successfully.");
});
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("cancelModal").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();closeHelp();closeSupport();}});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>setPage(btn.dataset.page)));
document.getElementById("globalSearch").addEventListener("input",e=>{currentSearch=e.target.value;renderPage();});
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
function showDialog(id){const backdrop=document.getElementById(id);backdrop.classList.add("show");backdrop.setAttribute("aria-hidden","false");backdrop.querySelector(".close-button")?.focus();}
function hideDialog(id){const backdrop=document.getElementById(id);backdrop.classList.remove("show");backdrop.setAttribute("aria-hidden","true");}
function openHelp(){showDialog("helpBackdrop");}
function closeHelp(){hideDialog("helpBackdrop");}
function openSupport(){showDialog("supportBackdrop");}
function closeSupport(){hideDialog("supportBackdrop");}
document.getElementById("helpButton").addEventListener("click",openHelp);
document.getElementById("helpTitleButton").addEventListener("click",openHelp);
document.getElementById("helpSymbolButton").addEventListener("click",openSupport);
document.getElementById("closeHelp").addEventListener("click",closeHelp);
document.getElementById("closeHelpBottom").addEventListener("click",closeHelp);
document.getElementById("helpBackdrop").addEventListener("click",e=>{if(e.target.id==="helpBackdrop")closeHelp();});
document.getElementById("closeSupport").addEventListener("click",closeSupport);
document.getElementById("closeSupportBottom").addEventListener("click",closeSupport);
document.getElementById("supportBackdrop").addEventListener("click",e=>{if(e.target.id==="supportBackdrop")closeSupport();});
const supportTopics={
 navigation:{title:"Moving around CampusOS",body:"Use the menu on the left to switch between Dashboard, Students, Faculty, Attendance, Notices, Events, Timetable, Assignments and Feedback. On a small screen, use the menu button in the top bar."},
 records:{title:"Adding and managing records",body:"Open a module and use its action button to add an entry. Use Edit to update an existing entry and Delete to remove one. Check required fields before saving; a confirmation appears after a successful change."},
 scrolling:{title:"When a page is longer than the screen",body:"Scroll inside the main content area to see the rest of the current page. The top bar stays available while you scroll. On a phone-sized screen, swipe up or down over the page content."},
 data:{title:"Where your changes are saved",body:"CampusOS stores demo records in this browser using LocalStorage. They remain after a refresh in the same browser, but are not automatically shared with another browser, device or computer. Avoid using real sensitive student information in this demo."}
};
document.querySelectorAll("[data-support-topic]").forEach(button=>button.addEventListener("click",()=>{
 const topic=supportTopics[button.dataset.supportTopic];if(!topic)return;
 document.querySelectorAll("[data-support-topic]").forEach(item=>item.classList.toggle("active",item===button));
 document.getElementById("supportAnswer").innerHTML=`<h3>${topic.title}</h3><p>${topic.body}</p>`;
}));
document.getElementById("notificationButton").addEventListener("click",()=>toast(`${data.notices.length} published notices · ${data.events.length} scheduled events`));
renderPage();
