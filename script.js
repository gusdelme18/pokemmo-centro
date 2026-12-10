document.querySelectorAll('.nav button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.nav button').forEach(x=>x.classList.remove('active'));
 document.querySelectorAll('section.group').forEach(x=>x.classList.remove('active'));
 b.classList.add('active');document.getElementById(b.dataset.tab).classList.add('active');
 document.getElementById('search').value='';filterCards();
}));
function showTeam(teamId, btn) {
    document.querySelectorAll('.team-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.team-tabs button').forEach(b => b.classList.remove('active'));
    document.getElementById(teamId).classList.add('active');
    btn.classList.add('active');
}
function expandAll(open){document.querySelectorAll('section.group.active details').forEach(d=>d.open=open)}
function filterCards(){
 const q=document.getElementById('search').value.toLowerCase();
 document.querySelectorAll('section.group.active .card').forEach(c=>{c.style.display=c.innerText.toLowerCase().includes(q)?'':'none'});
 document.querySelectorAll('section.group.active details').forEach(d=>{d.style.display=d.innerText.toLowerCase().includes(q)||!q?'':'none'});
}