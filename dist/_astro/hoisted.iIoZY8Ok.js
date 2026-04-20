import"./hoisted.BcFTPNx4.js";const e=document.getElementById("contact-form"),t=e?.querySelector('button[type="submit"]'),o=document.getElementById("form-success"),r=document.getElementById("form-error"),c=t?.innerHTML;e?.addEventListener("submit",async n=>{if(n.preventDefault(),!e.querySelector('[name="website"]')?.value){t.disabled=!0,t.innerHTML=`
      <svg class="animate-spin w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sender...
    `,new FormData(e);try{await new Promise(s=>setTimeout(s,1e3)),e.classList.add("hidden"),o?.classList.remove("hidden"),r?.classList.add("hidden")}catch{t.disabled=!1,t.innerHTML=c,r?.classList.remove("hidden")}}});
