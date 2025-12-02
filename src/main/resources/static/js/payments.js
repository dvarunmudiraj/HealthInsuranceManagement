/* payments.js - simple payment submission + history */
window.addEventListener('load', async ()=>{
  if(location.pathname.endsWith('payments.html')) {
    const p = await fetch('/api/policies',{credentials:'include'});
    const policies = p.ok?await p.json():[];
    const sel = document.getElementById('payPolicy');
    if(sel) policies.forEach(pol=> sel.insertAdjacentHTML('beforeend', `<option value="${pol.policyId}">${pol.policyNumber}</option>`));
  }
  if(location.pathname.endsWith('payment-history.html')) loadPayments();
});

async function makePayment(ev){
  ev.preventDefault();
  const policyId = document.getElementById('payPolicy').value;
  const amount = document.getElementById('payAmount').value;
  const body = { policy: { policyId: Number(policyId) }, paymentAmount: Number(amount), paymentDate: new Date().toISOString().split('T')[0] };
  const res = await fetch('/api/payments', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify(body)});
  if(!res.ok){ alert('Payment failed'); return; }
  alert('Payment success'); window.location='payment-history.html';
}

async function loadPayments(){
  const res = await fetch('/api/payments', {credentials:'include'});
  const list = res.ok ? await res.json() : [];
  document.getElementById('paymentsList').innerHTML = list.map(p=>`<div class="card" style="margin-bottom:12px">Policy: ${p.policy?.policyNumber || p.policy} • ₹${p.paymentAmount} • ${p.paymentStatus}</div>`).join('');
}
