/* policies.js - list + detail helpers */
window.addEventListener('load', async ()=>{
  if(location.pathname.endsWith('policies.html')) loadPolicies();
  if(location.pathname.endsWith('policy-details.html')) loadPolicyDetail();
});

async function loadPolicies(){
  const res = await fetch('/api/policies',{credentials:'include'});
  if(!res.ok){ document.getElementById('policiesList').innerHTML = '<p class="small">Unable to load</p>'; return; }
  const list = await res.json();
  const html = list.map(p=>`
    <div class="card" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h3 style="margin:0">${p.policyNumber}</h3>
          <p class="small">${p.coverageType} • Premium: ₹${p.premiumAmount}</p>
        </div>
        <div>
          <a class="btn" href="policy-details.html?id=${p.policyId}">View</a>
        </div>
      </div>
    </div>
  `).join('');
  document.getElementById('policiesList').innerHTML = html || '<p class="small">No policies found</p>';
}

async function loadPolicyDetail(){
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if(!id){ document.getElementById('policyDetail').innerHTML = '<p>Missing ID</p>'; return; }
  const res = await fetch(`/api/policies/${id}`, {credentials:'include'});
  if(!res.ok){ document.getElementById('policyDetail').innerHTML = '<p>Not found</p>'; return; }
  const p = await res.json();
  document.getElementById('policyDetail').innerHTML = `
    <div class="card">
      <h2>${p.policyNumber}</h2>
      <p class="small">Coverage: ${p.coverageType}</p>
      <p>Coverage Amount: ₹${p.coverageAmount}</p>
      <p>Premium: ₹${p.premiumAmount}</p>
      <p>Start: ${p.startDate} • End: ${p.endDate}</p>
      <p>Status: ${p.policyStatus}</p>
    </div>
  `;
}
