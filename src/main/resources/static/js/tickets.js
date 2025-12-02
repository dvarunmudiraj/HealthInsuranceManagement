/* tickets.js - support tickets */
window.addEventListener('load', async ()=>{
  if(location.pathname.endsWith('support.html')) loadTickets();
  if(location.pathname.endsWith('create-ticket.html')) initTicket();
});

async function loadTickets(){
  const res = await fetch('/api/tickets', {credentials:'include'});
  const list = res.ok ? await res.json() : [];
  document.getElementById('ticketsList').innerHTML = list.map(t=>`<div class="card" style="margin-bottom:12px"><strong>#${t.ticketId}</strong> ${t.issueDescription} • ${t.ticketStatus}</div>`).join('');
}

async function createTicket(ev){
  ev.preventDefault();
  const desc = document.getElementById('ticketDesc').value;
  const res = await fetch('/api/tickets', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ issueDescription: desc })});
  if(!res.ok){ alert('Failed'); return; }
  alert('Ticket created'); window.location='support.html';
}

function initTicket(){}
