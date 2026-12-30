// The same file runs on the current issue and on the preserved archive pages.
(()=>{
'use strict';
let recordOpen;
window.COPPER_CLICKS = Object.freeze({
  enabled: true, host: "samueljsun.github.io", path: "/copper-observer/",
  api: "https://countapi.mileshilliard.com/api/v1",
  prefix: "samueljsun_copper_observer_press_a62d9e4",
  onOpen(fn){recordOpen=fn}
});
document.addEventListener('DOMContentLoaded',()=>{
  const read=document.querySelector('#readkey');
  const date=document.querySelector('time[datetime]')?.dateTime;
  const root=document.documentElement;
  if(!read||!date||root.dataset.redirecting)return;
  // The first two editions have the old button handler embedded in their HTML.
  // Feed them the same event without changing the archived files or API keys.
  if(!recordOpen){
    const note=document.querySelector('.endnote details p');
    const guides={
      'zh-CN':'打开一期报纸计一次，翻页、刷新、切换语言不重复计。白键每按一次再加一。红键单独累计订阅入口的点击。四语各期合计，数字不代表独立读者或订阅人数。公开的 Count API 计数可以被外部改动。“本机”只显示当前浏览器的记录。',
      'zh-Hant':'開啟一期報紙計一次，翻頁、重新整理、切換語言不重複計。白鍵每按一次再加一。紅鍵單獨累計訂閱入口的點擊。四語各期合計，數字不代表不重複讀者或訂閱人數。公開的 Count API 計數可能被外部更改。「本機」只顯示目前瀏覽器的紀錄。',
      en:'Opening an issue counts once. Turning pages, reloading and switching languages add nothing. Each press of the white button adds one read. Red button taps count separately. Totals cover all editions and languages. They do not measure unique readers or subscribers. Anyone can change the public Count API totals. Local means this browser only.',
      es:'Abrir un número cuenta como una lectura. Pasar de página, recargar o cambiar de idioma no suma. Cada pulsación del botón blanco añade otra lectura. El rojo cuenta los clics por separado. Los totales abarcan todos los números e idiomas y no miden lectores únicos ni suscriptores. Cualquiera puede modificar los totales de Count API. Local indica solo este navegador.'
    };
    if(note)note.textContent=guides[root.lang]||guides.en;
    const badge=document.querySelector('#scope-read');
    if(badge){
      const label={'zh-CN':'打开或点击 +1','zh-Hant':'開啟或點擊 +1',en:'Open or tap +1',es:'Abrir o pulsar +1'}[root.lang];
      const old=badge.dataset.global;
      if(old&&label){
        badge.dataset.global=label;
        badge.dataset.local=badge.dataset.local.replace(old,label);
        badge.textContent=badge.textContent.replace(old,label);
      }
    }
    recordOpen=()=>read.click();
  }

  const lastKey='cu.last-visible-issue',nextKey='cu.continue-issue';
  let previous='',next=null;
  try{
    previous=sessionStorage.getItem(lastKey);
    next=JSON.parse(sessionStorage.getItem(nextKey));
    sessionStorage.removeItem(nextKey);
  }catch{}
  const type=window.performance?.getEntriesByType?.('navigation')[0]?.type;
  const replay=type==='back_forward'||(type==='reload'&&(!previous||previous===date));
  const continuing=next?.date===date&&next.path===location.pathname&&Date.now()-next.time<60000;
  const portable=root.dataset.readMode;
  let handled=portable?portable==='continue':replay||continuing;
  function visible(){
    if(document.hidden||document.prerendering)return;
    if(!portable)try{sessionStorage.setItem(lastKey,date)}catch{}
    if(handled)return;
    handled=true;
    recordOpen();
  }
  // Carry a single-use token only on a language switch or a link to this same issue.
  // An independent visit (including another date in the same tab) still counts.
  if(!portable)for(const link of document.querySelectorAll('.langs a, #linkissue')){
    link.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||link.target==='_blank'||link.pathname===location.pathname)return;
      try{sessionStorage.setItem(nextKey,JSON.stringify({path:link.pathname,date,time:Date.now()}))}catch{}
    });
  }
  document.addEventListener('visibilitychange',visible);
  document.addEventListener('prerenderingchange',visible);
  window.addEventListener('pageshow',visible);
  visible();
},{once:true});
})();
