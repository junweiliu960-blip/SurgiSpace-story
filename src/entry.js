import {chooseNickname} from './nickname-form.js';
import './player.css';
const root=document.querySelector('#app');
root.innerHTML=`<main class="entry-screen"><div class="entry-mark">S<span>+</span></div><p class="entry-kicker">SURGISPACE / 外科密室</p><h1>病灶暗藏迷局，<br>突围生死密室</h1><p>投资序章 · 双病例诊疗 · 悬疑逃生</p><div role="status" id="entry-status"></div><small>无需登录。本局不保存进度，刷新或关闭页面后重新开始。</small></main>`;
await chooseNickname(root);
await import('./main.js');
window.surgispace.campaignMenu();
