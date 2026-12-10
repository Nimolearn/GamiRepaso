(function(){
  const t=document.getElementById('prompt-texto');if(!t)return;
  const css=document.createElement('style');
  css.textContent='body{padding-bottom:70px}#pbtn{position:fixed;right:16px;bottom:16px;z-index:50;background:#000;color:#fff;border:0;border-radius:999px;padding:12px 20px;font:700 1rem system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}#pbtn:focus-visible{outline:3px solid #2bb3a3;outline-offset:2px}#pbox{display:none;position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.55);align-items:center;justify-content:center;padding:16px}#pbox.on{display:flex}#pbox .in{background:#fff;border-radius:14px;max-width:760px;width:100%;max-height:88vh;display:flex;flex-direction:column;padding:16px}#pbox pre{white-space:pre-wrap;background:#111;color:#f2f2f2;border-radius:10px;padding:14px;overflow:auto;font:0.92rem/1.45 ui-monospace,Consolas,monospace;margin:10px 0}#pbox .row{display:flex;gap:8px;justify-content:flex-end}#pbox button{border:0;border-radius:999px;padding:9px 16px;font-weight:700;cursor:pointer}#pcopy{background:#000;color:#fff}#pclose{background:#eee}';
  document.head.appendChild(css);
  const b=document.createElement('button');b.id='pbtn';b.textContent='Prompt';b.setAttribute('aria-haspopup','dialog');
  const box=document.createElement('div');box.id='pbox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Prompt para crear este recurso');
  box.innerHTML='<div class="in"><b>Prompt para crear este recurso con IA</b><span style="font-size:.85rem;color:#555">Cópialo y pégalo en Gemini (Canvas), ChatGPT o Claude. Luego publica el HTML en Google Sites con "Insertar › Insertar código".</span><pre></pre><div class="row"><button id="pclose">Cerrar</button><button id="pcopy">Copiar prompt</button></div></div>';
  box.querySelector('pre').textContent=t.textContent.trim();
  document.body.append(b,box);
  b.onclick=()=>{box.classList.add('on');box.querySelector('#pcopy').focus()};
  box.querySelector('#pclose').onclick=()=>box.classList.remove('on');
  box.onclick=e=>{if(e.target===box)box.classList.remove('on')};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')box.classList.remove('on')});
  box.querySelector('#pcopy').onclick=async e=>{const txt=t.textContent.trim();
    try{await navigator.clipboard.writeText(txt)}catch(_){const r=document.createRange();r.selectNodeContents(box.querySelector('pre'));const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy')}
    e.target.textContent='¡Copiado!';setTimeout(()=>e.target.textContent='Copiar prompt',1600)};
})();
