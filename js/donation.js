document.addEventListener("DOMContentLoaded", () => {
  // === STEP NAVIGATION ===
  const tabBtns = document.querySelectorAll(".donationTabBtn");
  const steps = document.querySelectorAll(".donationStep");

  const donationInput = document.querySelector(".donationAmount");
  const recurringInput = document.querySelector(".recurringAmount");
  const supportCheckbox = document.querySelector("#step1 .donationStep__support input[type='checkbox']");
  const totalDisplay = document.getElementById("total");

  const paymentBtns = document.querySelectorAll(".paymentBtn");
  const paymentForms = document.querySelectorAll(".paymentForm");
  const cardForm = document.querySelector("#cardForm");

  // ---------- Utilities ----------
  const parseCurrency = (val) => parseFloat((val || "").replace(/[^0-9.]/g, "")) || 0;
  const formatCurrency = (num) => "$" + (num ? num.toLocaleString(undefined,{maximumFractionDigits:2}) : "0");

  function showStep(stepId) {
    const step = document.querySelector(stepId);
    if (!step) return;
    steps.forEach(s => s.classList.toggle("active", s === step));
    tabBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-step") === stepId));
  }

  tabBtns.forEach(btn => btn.addEventListener("click", ()=>showStep(btn.dataset.step)));

  // ---------- Buttons inside steps ----------
  steps.forEach((step, i) => {
    const next = step.querySelector(".donationStep__buttons .button.primary");
    const back = step.querySelector(".donationStep__back .button.solid");
    const cancel = step.querySelector(".donationStep__buttons .button.solid:not(.primary)");

    if (next) next.addEventListener("click", ()=> {
      if (!validateStep(step)) return;
      if (i + 1 < steps.length) showStep("#"+steps[i+1].id);
    });
    if (back) back.addEventListener("click", ()=> {
      if (i - 1 >= 0) showStep("#"+steps[i-1].id);
    });
    if (cancel) cancel.addEventListener("click", ()=> window.history.back());
  });

  // ---------- Validation ----------
  function validateStep(step) {
    let valid = true;
    const fields = step.querySelectorAll("input");
    fields.forEach(f=>{
      f.classList.remove("error");
      const label = f.closest(".input__outer")?.querySelector("p");
      const requiredByStar = label && label.textContent.includes("*");

      if ((f.required || requiredByStar)) {
        if (f.tagName === "SELECT") {
          if (!f.value || f.value.trim() === "") {
            f.classList.add("error");
            valid = false;
          }
        } else if (!f.value.trim()) {
          f.classList.add("error");
          valid = false;
        }
      }
    });
    return valid;
  }
  // ---------- Currency inputs ----------
  function attachCurrency(input){
    if(!input) return;
    input.value = formatCurrency(parseCurrency(input.value));
    input.addEventListener("input", e=>{
      const num = parseCurrency(e.target.value);
      e.target.value = formatCurrency(num);
      updateTotal();
    });
    input.addEventListener("keydown", e=>{
      const allowed = ["Backspace","Delete","ArrowLeft","ArrowRight","Tab"];
      if (allowed.includes(e.key)) return;
      if (!/[\d.]/.test(e.key) || (e.key==="." && e.target.value.includes("."))) e.preventDefault();
    });
  }
  attachCurrency(donationInput);
  attachCurrency(recurringInput);

  // ---------- Total ----------
  function updateTotal(){
    const donation = parseCurrency(donationInput?.value);
    const recurring = parseCurrency(recurringInput?.value);
    const support = supportCheckbox?.checked ? 50 : 0;
    totalDisplay.textContent = formatCurrency(donation + recurring + support);
  }
  supportCheckbox?.addEventListener("change", updateTotal);
  updateTotal();

  // ---------- Payment toggle ----------
  paymentBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.payment;
      const form = document.querySelector(id);
      paymentBtns.forEach(b=>b.classList.remove("active"));
      paymentForms.forEach(f=>f.classList.remove("active"));
      btn.classList.add("active");
      if(form) form.classList.add("active");
      if(id==="#cardForm") cardForm.classList.add("active");
    });
  });

  // ---------- Expiry date auto-format ----------
  const expiryInput = document.querySelector("#cardForm .expiryInput");
  if (expiryInput) {
    expiryInput.addEventListener("input", (e)=>{
      let val = e.target.value.replace(/\D/g,"");
      if (val.length>4) val = val.slice(0,4);
      if (val.length>=3) val = val.slice(0,2)+"/"+val.slice(2);
      e.target.value = val;
    });
  }

  // remove red border on focus
  document.addEventListener("focusin",(e)=> e.target.classList?.remove("error"));
});

