window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();window.__v5InstallEvent=event;window.dispatchEvent(new Event("v5-install-ready"));});
window.addEventListener("appinstalled",()=>{window.__v5InstallEvent=null;});
if("serviceWorker" in navigator&&window.isSecureContext)window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{});});
