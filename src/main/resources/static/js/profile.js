/* profile.js */
window.addEventListener('load', async ()=>{
  if(!location.pathname.endsWith('profile.html')) return;
  const res = await fetch('/api/auth/profile', {credentials:'include'});
  if(!res.ok){ window.location='login.html'; return; }
  const u = await res.json();
  document.getElementById('username').value = u.username || '';
  document.getElementById('email').value = u.email || '';
});

async function updateProfile(ev){
  ev.preventDefault();
  alert('Profile update endpoint not implemented in backend. Implement and call /api/users/{id} to update.');
}
