(function(){
  const state = {
    employees: [],
    onboardings: [],
    exits: []
  };

  const dom = {
    year: document.getElementById('year'),
    navLinks: Array.from(document.querySelectorAll('.nav-link')),
    views: Array.from(document.querySelectorAll('.view')),
    // KPI and lists
    kpiEmployees: document.getElementById('kpiEmployees'),
    kpiOnboarding: document.getElementById('kpiOnboarding'),
    kpiExit: document.getElementById('kpiExit'),
    recentOnboardings: document.getElementById('recentOnboardings'),
    recentExits: document.getElementById('recentExits'),
    // Employees table
    employeesTableBody: document.querySelector('#employeesTable tbody'),
    employeeSearch: document.getElementById('employeeSearch'),
    // Import/Export
    exportBtn: document.getElementById('exportDataBtn'),
    importInput: document.getElementById('importDataInput'),
    // Onboarding
    onbForm: document.getElementById('onbForm'),
    onbPrev: document.getElementById('onbPrev'),
    onbNext: document.getElementById('onbNext'),
    onbComplete: document.getElementById('onbComplete'),
    onbStepper: document.getElementById('onbStepper'),
    onbSummary: document.getElementById('onbSummary'),
    // Exit
    exitForm: document.getElementById('exitForm'),
    exitPrev: document.getElementById('exitPrev'),
    exitNext: document.getElementById('exitNext'),
    exitComplete: document.getElementById('exitComplete'),
    exitStepper: document.getElementById('exitStepper')
  };

  function init(){
    dom.year.textContent = new Date().getFullYear();
    restore();
    bindNav();
    initOnboardingWizard();
    initExitWizard();
    bindImportExport();
    bindSearch();
    renderAll();
  }

  function persist(){
    localStorage.setItem('sears_hrms_state_v1', JSON.stringify(state));
  }
  function restore(){
    try{
      const raw = localStorage.getItem('sears_hrms_state_v1');
      if(raw){
        const saved = JSON.parse(raw);
        ['employees','onboardings','exits'].forEach(k=>{
          if(Array.isArray(saved[k])) state[k] = saved[k];
        });
      }
    }catch(e){ console.warn('restore failed', e); }
  }

  function bindNav(){
    dom.navLinks.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const target = btn.dataset.target;
        dom.navLinks.forEach(b=>b.classList.toggle('active', b===btn));
        dom.views.forEach(v=>v.classList.toggle('active', v.id===target));
      });
    });
  }

  function renderAll(){
    // KPIs
    dom.kpiEmployees.textContent = state.employees.filter(e=>e.status==='Active').length;
    dom.kpiOnboarding.textContent = state.onboardings.filter(o=>!o.completed).length;
    dom.kpiExit.textContent = state.exits.filter(x=>!x.completed).length;

    // Recent lists
    dom.recentOnboardings.innerHTML = state.onboardings.slice(-5).reverse().map(o=>`<li>${escapeHtml(o.fullName||o.email||'New hire')} · ${o.department||'-'}</li>`).join('');
    dom.recentExits.innerHTML = state.exits.slice(-5).reverse().map(x=>`<li>${escapeHtml(x.email)} · ${x.reason||'-'}</li>`).join('');

    // Employees table
    renderEmployeesTable();
  }

  function renderEmployeesTable(){
    const query = (dom.employeeSearch.value||'').toLowerCase();
    const rows = state.employees
      .filter(e=> e.name?.toLowerCase().includes(query) || e.email?.toLowerCase().includes(query))
      .slice()
      .reverse()
      .map(e=>{
        return `<tr>
          <td>${escapeHtml(e.name||'')}</td>
          <td>${escapeHtml(e.email||'')}</td>
          <td>${escapeHtml(e.department||'')}</td>
          <td>${escapeHtml(e.designation||'')}</td>
          <td>${escapeHtml(e.status||'')}</td>
        </tr>`
      }).join('');
    dom.employeesTableBody.innerHTML = rows || '<tr><td colspan="5" style="color:#94a3b8">No employees yet</td></tr>';
  }

  function bindSearch(){
    dom.employeeSearch.addEventListener('input', renderEmployeesTable);
  }

  // Import / Export
  function bindImportExport(){
    dom.exportBtn.addEventListener('click', ()=>{
      const data = JSON.stringify(state, null, 2);
      const blob = new Blob([data], {type:'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `sears_hrms_${new Date().toISOString().slice(0,10)}.json`;
      a.click(); URL.revokeObjectURL(url);
    });
    dom.importInput.addEventListener('change', async (e)=>{
      const file = e.target.files?.[0];
      if(!file) return;
      try{
        const text = await file.text();
        const data = JSON.parse(text);
        if(!data || typeof data !== 'object') throw new Error('Invalid data');
        ['employees','onboardings','exits'].forEach(k=>{
          if(Array.isArray(data[k])) state[k] = data[k];
        });
        persist();
        renderAll();
        alert('Import successful');
      }catch(err){
        alert('Import failed: ' + err.message);
      }finally{
        e.target.value = '';
      }
    });
  }

  // Onboarding Wizard
  function initOnboardingWizard(){
    const steps = Array.from(dom.onbForm.querySelectorAll('.form-step'));
    let index = 0;

    update();

    dom.onbPrev.addEventListener('click', ()=>{ if(index>0){ index--; update(); }});
    dom.onbNext.addEventListener('click', ()=>{
      if(index < steps.length-1){
        if(!validateStep(dom.onbForm, index)) return;
        index++;
        if(index === steps.length-1){
          dom.onbComplete.style.display='inline-block';
          dom.onbNext.style.display='none';
          buildOnboardingSummary();
        }
        update();
      }
    });
    dom.onbForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!validateStep(dom.onbForm, index)) return;
      const form = new FormData(dom.onbForm);
      const record = {
        id: 'onb_'+Date.now(),
        fullName: form.get('fullName')||'',
        email: form.get('email')||'',
        phone: form.get('phone')||'',
        address: form.get('address')||'',
        department: form.get('department')||'',
        designation: form.get('designation')||'',
        location: form.get('location')||'',
        joiningDate: form.get('joiningDate')||'',
        manager: form.get('manager')||'',
        approvals: {
          hr: !!form.get('approvalHR'),
          it: !!form.get('approvalIT'),
          finance: !!form.get('approvalFinance')
        },
        assets: {
          laptop: form.get('assetLaptop')||'',
          phone: form.get('assetPhone')||'',
          card: form.get('assetCard')||'',
          vpn: !!form.get('vpnAccess')
        },
        docsVerified: !!form.get('docsVerified'),
        completed: true,
        createdAt: new Date().toISOString()
      };
      state.onboardings.push(record);
      // Add employee as Active
      state.employees.push({
        id: 'emp_'+Date.now(),
        name: record.fullName,
        email: record.email,
        department: record.department,
        designation: record.designation,
        status: 'Active',
        joiningDate: record.joiningDate
      });
      persist();
      dom.onbForm.reset();
      index = 0; resetStepper(dom.onbStepper); dom.onbComplete.style.display='none'; dom.onbNext.style.display='inline-block';
      update();
      renderAll();
      alert('Onboarding completed');
    });

    function update(){
      steps.forEach((s,i)=>s.classList.toggle('active', i===index));
      Array.from(dom.onbStepper.children).forEach((s,i)=>s.classList.toggle('active', i<=index));
      dom.onbPrev.disabled = index===0;
    }

    function buildOnboardingSummary(){
      const form = new FormData(dom.onbForm);
      const obj = {};
      for(const [k,v] of form.entries()) obj[k] = v;
      dom.onbSummary.textContent = JSON.stringify(obj, null, 2);
    }
  }

  // Exit Wizard
  function initExitWizard(){
    const steps = Array.from(dom.exitForm.querySelectorAll('.form-step'));
    let index = 0;

    update();

    dom.exitPrev.addEventListener('click', ()=>{ if(index>0){ index--; update(); }});
    dom.exitNext.addEventListener('click', ()=>{
      if(index < steps.length-1){
        if(!validateStep(dom.exitForm, index)) return;
        index++;
        if(index === steps.length-1){
          dom.exitComplete.style.display='inline-block';
          dom.exitNext.style.display='none';
        }
        update();
      }
    });
    dom.exitForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!validateStep(dom.exitForm, index)) return;
      const form = new FormData(dom.exitForm);
      const email = String(form.get('email')||'');
      const record = {
        id: 'exit_'+Date.now(),
        email,
        lwd: form.get('lwd')||'',
        reason: form.get('reason')||'',
        steps: {
          handoverDocs: !!form.get('handoverDocs'),
          handoverCode: !!form.get('handoverCode'),
          handoverKnowledge: !!form.get('handoverKnowledge'),
          returnedLaptop: !!form.get('returnedLaptop'),
          returnedPhone: !!form.get('returnedPhone'),
          returnedCard: !!form.get('returnedCard'),
          clearHR: !!form.get('clearHR'),
          clearIT: !!form.get('clearIT'),
          clearFinance: !!form.get('clearFinance')
        },
        notes: form.get('exitNotes')||'',
        settlement: {
          buyout: Number(form.get('buyout')||0),
          final: Number(form.get('settlement')||0)
        },
        completed: true,
        createdAt: new Date().toISOString()
      };
      state.exits.push(record);
      // Update employee to Exited
      const emp = state.employees.find(e=> (e.email||'').toLowerCase() === email.toLowerCase());
      if(emp){
        emp.status = 'Exited';
        emp.lastWorkingDay = record.lwd;
      }
      persist();
      dom.exitForm.reset();
      index = 0; resetStepper(dom.exitStepper); dom.exitComplete.style.display='none'; dom.exitNext.style.display='inline-block';
      update();
      renderAll();
      alert('Exit process completed');
    });

    function update(){
      steps.forEach((s,i)=>s.classList.toggle('active', i===index));
      Array.from(dom.exitStepper.children).forEach((s,i)=>s.classList.toggle('active', i<=index));
      dom.exitPrev.disabled = index===0;
    }
  }

  function resetStepper(stepper){
    Array.from(stepper.children).forEach((s,i)=>s.classList.toggle('active', i===0));
  }

  function validateStep(formEl, stepIndex){
    // Basic validation for required inputs in current step only
    const current = formEl.querySelector(`.form-step[data-step="${stepIndex+1}"]`);
    if(!current) return true;
    const requiredInputs = Array.from(current.querySelectorAll('input[required], select[required], textarea[required]'));
    for(const el of requiredInputs){
      if(!el.value){
        el.focus();
        el.reportValidity?.();
        return false;
      }
    }
    return true;
  }

  function escapeHtml(str){
    return String(str||'').replace(/[&<>"]+/g, s=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[s]));
  }

  // Kickoff
  document.addEventListener('DOMContentLoaded', init);
})();