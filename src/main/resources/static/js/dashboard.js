/* dashboard.js for user-dashboard */
window.addEventListener('load', async ()=>{
  const profile = await fetch('/api/auth/profile',{credentials:'include'});
  if(!profile.ok){ window.location='login.html'; return;}
  const user = await profile.json();
  document.getElementById('welcomeUser').textContent = `Welcome, ${user.username}!`;
  loadKPIs();
});

async function loadKPIs(){
  const p = await fetch('/api/policies',{credentials:'include'});
  const policies = p.ok ? await p.json() : [];
  const c = await fetch('/api/claims',{credentials:'include'});
  const claims = c.ok ? await c.json() : [];
  const pay = await fetch('/api/payments',{credentials:'include'});
  const payments = pay.ok ? await pay.json() : [];
  const t = await fetch('/api/tickets',{credentials:'include'});
  const tickets = t.ok ? await t.json() : [];
  document.getElementById('kpiPolicies').textContent = policies.length;
  document.getElementById('kpiClaims').textContent = claims.length;
  document.getElementById('kpiPayments').textContent = payments.length;
  document.getElementById('kpiTickets').textContent = tickets.length;
}

async function logout(){
  await fetch('/api/auth/logout',{method:'POST', credentials:'include'});
  window.location='login.html';
}
