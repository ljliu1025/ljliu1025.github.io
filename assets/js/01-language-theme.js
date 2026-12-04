let zh=false;document.getElementById('lang').onclick=()=>{zh=!zh;document.documentElement.lang=zh?'zh-CN':'en';document.querySelectorAll('[data-en]').forEach(e=>e.textContent=zh?e.dataset.zh:e.dataset.en);document.getElementById('lang').textContent=zh?'English':'中文'};document.getElementById('theme').onclick=()=>document.body.classList.toggle('dark');
const originalLanguageHandler=document.getElementById('lang').onclick;
document.getElementById('lang').onclick=()=>{
 originalLanguageHandler();
 document.title=zh?'刘罗杰 | 个人主页与作品集':'Luojie Liu | Personal Homepage & Portfolio';
 document.querySelector('.portrait img')?.setAttribute('alt',zh?'刘罗杰':'Luojie Liu');
 document.getElementById('theme').setAttribute('aria-label',zh?'切换深色模式':'Toggle theme');
};

const themeButton=document.getElementById('theme');
themeButton.setAttribute('aria-pressed','false');
themeButton.onclick=()=>{const dark=document.body.classList.toggle('dark');themeButton.textContent=dark?'☾':'☀';themeButton.setAttribute('aria-pressed',String(dark));if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const flash=document.createElement('div');flash.className='theme-flash';document.body.append(flash);setTimeout(()=>flash.remove(),700)}};
themeButton.textContent='☀';
