/* admin.js - admin dashboard */
window.addEventListener('load', async ()=>{
  const profile = await fetch('/api/auth/profile',{credentials:'include'});
  if(!profile.ok){ window.location='login.html'; return;}
  const user = await profile.json();
  if(user.role !== 'ADMIN' && user.role !== 'AGENT') { window.location='user-dashboard.html'; return; }
  document.querySelector('.brandName')?.textContent && (document.querySelector('.brandName').textContent = `HIMS Admin`);
  loadAnalytics();
  loadRecent();
});

async function loadAnalytics(){
  const p = await fetch('/api/policies',{credentials:'include'}); const policies = p.ok?await p.json():[];
  const c = await fetch('/api/claims',{credentials:'include'}); const claims = c.ok?await c.json():[];
  const u = await fetch('/api/users',{credentials:'include'}); const users = u.ok?await u.json():[];
  const t = await fetch('/api/tickets',{credentials:'include'}); const tickets = t.ok?await t.json():[];
  document.getElementById('aPolicies').textContent = policies.length;
  document.getElementById('aClaims').textContent = claims.length;
  document.getElementById('aUsers').textContent = users.length;
  document.getElementById('aTickets').textContent = tickets.length;
}

async function loadRecent(){
  const rows = [
    {user:'John', action:'Submitted Claim', date:'2025-12-02'},
    {user:'Asha', action:'Created Policy', date:'2025-12-01'}
  ];
  document.getElementById('recentActivity').innerHTML = rows.map(r=>`<tr><td>${r.user}</td><td>${r.action}</td><td>${r.date}</td></tr>`).join('');
}

async function logout(){
  await fetch('/api/auth/logout',{method:'POST', credentials:'include'}); window.location='login.html';
}
