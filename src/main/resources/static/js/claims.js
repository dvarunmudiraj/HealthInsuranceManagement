/* claims.js - list + submit */
window.addEventListener('load', ()=>{
  if(location.pathname.endsWith('claims.html')) loadClaims();
  if(location.pathname.endsWith('submit-claim.html')) initClaimForm();
});

async function loadClaims(){
  const res = await fetch('/api/claims',{credentials:'include'});
  if(!res.ok){ document.getElementById('claimsList').innerHTML = '<p class="small">Error</p>'; return; }
  const list = await res.json();
  document.getElementById('claimsList').innerHTML = list.map(c=>`
    <div class="card" style="margin-bottom:12px">
      <strong>Claim #${c.claimId}</strong> • ₹${c.claimAmount} • ${c.claimStatus}
    </div>
  `).join('') || '<p class="small">No claims yet</p>';
}

async function initClaimForm(){
  // fill policy dropdown
  const p = await fetch('/api/policies',{credentials:'include'});
  const policies = p.ok ? await p.json() : [];
  const sel = document.getElementById('claimPolicy');
  if(sel) policies.forEach(pol => sel.insertAdjacentHTML('beforeend', `<option value="${pol.policyId}">${pol.policyNumber}</option>`));
}

async function submitClaim(ev){
  ev.preventDefault();
  const policyId = document.getElementById('claimPolicy').value;
  const amount = document.getElementById('claimAmount').value;
  const date = document.getElementById('claimDate').value;
  const doctor = document.getElementById('doctorId').value;
  const body = { policy: { policyId: Number(policyId) }, claimAmount: Number(amount), claimDate: date, doctorId: doctor ? Number(doctor) : null };
  const res = await fetch('/api/claims', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify(body)});
  if(!res.ok){ alert('Submit failed'); return; }
  alert('Claim submitted'); window.location='claims.html';
}
