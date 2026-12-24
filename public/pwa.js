window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();window.__v5InstallEvent=event;window.dispatchEvent(new Event("v5-install-ready"));});
window.addEventListener("appinstalled",()=>{window.__v5InstallEvent=null;});
// Do not auto-reload: a user may be editing a form or submitting a return.
if("serviceWorker" in navigator&&window.isSecureContext)window.addEventListener("load",()=>{
 const running=document.querySelector('meta[name="superapp-version"]')?.content;let lastCheck=0,notice=null;
 function announce(version){
  if(!running||!version||version===running)return;
  if(notice)return;
  notice=document.createElement("div");notice.className="v524-update";notice.setAttribute("role","status");
  const message=document.createElement("span");message.textContent="Versi baru SuperApp tersedia.";
  const refresh=document.createElement("button");refresh.type="button";refresh.textContent="Muat ulang";
  refresh.addEventListener("click",()=>{
   const url=new URL(window.location.href);url.searchParams.set("v",version);window.location.replace(url.href);
  });
  notice.append(message,refresh);document.body.appendChild(notice);
 }
 async function check(){
  if(document.hidden||Date.now()-lastCheck<30000)return;lastCheck=Date.now();
  try{const result=await fetch("/version.json",{cache:"no-store"});if(result.ok){const info=await result.json();if(typeof info.version==="string")announce(info.version)}}catch(_){}
 }
 navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(reg=>{
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){check();reg.update().catch(()=>{})}});
  window.addEventListener("pageshow",()=>{check();reg.update().catch(()=>{})});
  navigator.serviceWorker.addEventListener("controllerchange",()=>{lastCheck=0;check()});
 }).catch(()=>{});
 check();
});
