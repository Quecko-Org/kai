/* frame-safety: if the host never fires requestAnimationFrame, fall back to a 60fps timer and re-kick every pending loop */
(function(){const nat=window.requestAnimationFrame.bind(window),pend=new Map();let ok=false,mode="native",seq=0;
nat(()=>{ok=true});
window.requestAnimationFrame=function(cb){if(mode==="timer")return setTimeout(()=>cb(performance.now()),16);const id=++seq;pend.set(id,cb);nat(t=>{if(pend.has(id)){pend.delete(id);cb(t)}});return id};
window.cancelAnimationFrame=function(id){pend.delete(id);clearTimeout(id)};
setTimeout(()=>{if(!ok){mode="timer";window.__rafFallback=true;const cbs=[...pend.values()];pend.clear();cbs.forEach(cb=>setTimeout(()=>cb(performance.now()),16))}},500)})();
