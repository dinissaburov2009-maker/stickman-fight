/* js/init.js — запуск: шрифты, первичная отрисовка, игровой цикл */
/* ===== Init & Start Loops ===== */
if(document.fonts&&document.fonts.load){document.fonts.load("900 32px 'Cinzel Decorative'").catch(()=>{});document.fonts.load('700 20px Rajdhani').catch(()=>{})}
syncSet();applyLang(LANG);prender();qBadge();sbSyncBtn();
showCh(ownedCh(selCh)?selCh:2);applyChar();applyLY();
pvLoop();requestAnimationFrame(loop);
