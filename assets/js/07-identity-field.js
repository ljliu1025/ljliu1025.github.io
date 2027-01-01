/* LL identity field — vanilla Canvas 2D, no dependencies.
   Edit PERSONAL to customize the biography. Fine directional wake, elastic point lattice and ambient rain.
   Coordinates are CSS pixels; DPR is capped to reduce GPU/memory cost. */
(() => {
  "use strict";
  const PERSONAL = {
    // The award names, activities and topics below come from the existing homepage.
    en: [
      "NORTHEASTERN UNIVERSITY", "INFORMATION MANAGEMENT & INFORMATION SYSTEMS",
      "NATIONAL GOLD AWARD", "NATIONAL FIRST PRIZE", "NATIONAL SECOND PRIZE",
      "PRESIDENT'S MEDAL NOMINATION", "OUTSTANDING STUDENT SCHOLARSHIP",
      "OUTSTANDING STUDENT CADRE", "TOP TEN NEW MEDIA EDITORS",
      "CCTV DRAGON BOAT FESTIVAL SPECIAL", "POETRY & PROSE RECITATION",
      "CAMPUS TOP TEN SINGERS", "VOLUNTEER SERVICE", "MARKET ANALYSIS",
      "EVOLUTIONARY COOPERATION", "COMPLEX NETWORKS", "GAME THEORY",
      "PLATFORM ECONOMY", "COLLECTIVE DECISION-MAKING", "SOCIAL LEARNING",
      "FINANCIAL MODELING", "DATA PROCESSING", "FORECASTING", "PAPER WRITING",
      "HOSTING & EVENTS", "MUSIC & PERFORMING ARTS", "PUBLIC SPEAKING",
      "CONTENT OPERATIONS", "PRODUCT OPERATIONS", "CAMPUS LEADERSHIP",
      "CURIOSITY", "USER INTERVIEWS", "PRODUCT DESIGN", "A/B TESTING", "COLLABORATION"
    ],
    zh: [
      "东北大学", "信息管理与信息系统", "国家级金奖", "国家级一等奖", "国家级二等奖",
      "学生创新创业校长奖章提名", "东北大学优秀学生奖学金", "优秀团学干部", "东北大学十佳新媒编辑",
      "央视总台端午特别节目", "诗歌散文朗诵", "校园十佳歌手大赛", "志愿服务", "市场分析",
      "合作演化", "复杂网络", "博弈论", "平台经济", "集体决策", "社会学习",
      "财务建模", "数据处理", "结果预测", "论文撰写", "舞台与主持", "音乐与艺术",
      "演讲与表达", "内容运营", "产品运营", "校园与学生工作", "好奇心", "用户访谈", "产品设计", "A/B 测试", "协作"
    ]
    // Personality: add your own verified traits to both arrays.
  };
  const LOGO = "M12 68 Q9 64 15 58 L100 13 Q109 8 110 19 L101 66 L145 44 Q151 42 150 50 L139 103 Q137 113 127 119 L40 151 Q30 154 35 142 L48 105 L17 115 Q9 117 12 107 L26 76 Z M49 61 L82 43 L70 87 L112 69 L106 91 L65 110 L57 134 L119 108 L130 65 L89 83 L99 28 Z";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
  const rand = n => { const v=Math.sin(n*127.1+311.7)*43758.5453; return v-Math.floor(v); };
  const lang = () => document.documentElement.lang.startsWith("zh") ? "zh":"en";
  const quietGlyphs = ".·:+-=*";
  const TAU = Math.PI*2;



  // All distances are CSS pixels. Pointer head is much narrower than the older wake.
  const FX = {
    tipWidth: 18, wakeWidth: 270, wakeLife: 2.96, spacing: 9,
    headBrightness: 1.00, tailBrightness: .90,
    maxTrail: 290, rainMin: 5200, rainMax: 9200,
    rainLife: 3.8, rainSpeed: 41, rainWidth: 13,
    pushRadius: 36, push: 3.0, spring: 82, damping: 11,
    breathPeriod: 11.2, scanPeriod: 34, timeScale: .5
  };
  class IdentityField {
    constructor(el) {
      this.el=el;this.canvas=el.querySelector("canvas");this.ctx=this.canvas.getContext("2d");
      if(!this.ctx)return;
      this.kind=el.dataset.llField;this.points=[];this.wake=[];this.rain=[];
      this.inside=false;this.last=null;this.visible=true;this.raf=0;this.timer=0;this.prev=0;
      this.resize=()=>this.build();
      if("ResizeObserver" in window)new ResizeObserver(this.resize).observe(el);
      else window.addEventListener("resize",this.resize);
      if("IntersectionObserver" in window)new IntersectionObserver(([entry])=>{
        this.visible=entry.isIntersecting;
        if(!this.visible)this.sleep();
        else {this.request();this.scheduleRain();}
      }).observe(el);
      el.addEventListener("pointerenter",e=>{
        if(e.pointerType!=="touch"){this.inside=true;this.last=null;this.cancelRain();}
      });
      el.addEventListener("pointermove",e=>this.move(e),{passive:true});
      el.addEventListener("pointerdown",e=>this.move(e,true),{passive:true});
      el.addEventListener("pointerleave",()=>this.release());
      el.addEventListener("pointercancel",()=>this.release());
      el.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")this.release();});
      el.addEventListener("focus",()=>{
        if(el.matches(":focus-visible")){this.inside=true;this.cancelRain();this.drop(this.w*.68,this.h*.55,.85);}
      });
      el.addEventListener("blur",()=>this.release());
      reduced.addEventListener?.("change",()=>{this.sleep();this.request();this.scheduleRain();});
      document.addEventListener("visibilitychange",()=>{
        if(document.hidden)this.sleep();else{this.request();this.scheduleRain();}
      });
      this.build();if(document.fonts){
        document.fonts.ready.then(()=>this.build());
        document.fonts.addEventListener?.("loadingdone",()=>this.build());
      }
    }
    readPalette(){
      const s=getComputedStyle(this.el);
      const rgb=(k,f)=>s.getPropertyValue("--ll-"+k).trim()||f;
      this.palette={idle:rgb("idle","116,91,143"),wave:rgb("wave","105,61,148"),
        gain:clamp(parseFloat(s.getPropertyValue("--ll-gain"))||1,0,1),
        alt:rgb("wave-alt","167,65,116"),dot:rgb("dot","121,92,156"),glint:rgb("glint","130,87,179")};
    }
    cancelRain(){clearTimeout(this.timer);this.timer=0;}
    scheduleRain(first=false){
      this.cancelRain();
      if(this.inside||!this.visible||document.hidden||reduced.matches||!this.w)return;
      this.timer=setTimeout(()=>{
        this.timer=0;if(this.inside||!this.visible||document.hidden||reduced.matches)return;
        let x=this.w*(.12+Math.random()*.76),y=this.h*(.15+Math.random()*.64);
        if(this.kind==="signature"&&this.markPoints.length){
          const p=this.markPoints[Math.floor(Math.random()*this.markPoints.length)];x=p.x;y=p.y;
        }
        this.drop(x,y,.77);this.scheduleRain();
      },first?2800:FX.rainMin+Math.random()*(FX.rainMax-FX.rainMin));
    }
    drop(x,y,power=1){this.rain.push({x,y,power,t:performance.now()});this.request();}
    sleep(){
      this.cancelRain();clearTimeout(this.reduceTimer);this.reduceTimer=0;cancelAnimationFrame(this.raf);this.raf=0;this.prev=0;
      this.wake=[];this.rain=[];this.last=null;this.inside=false;
      for(const p of this.points)p.dx=p.dy=p.vx=p.vy=0;
    }
    release(){this.inside=false;this.last=null;this.scheduleRain();}
    move(e,force=false){
      if(!this.visible||!this.w)return;
      if(e.pointerType==="touch"&&e.type==="pointermove"&&!this.inside)return;
      const b=this.el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,t=performance.now();
      this.inside=true;this.cancelRain();
      if(reduced.matches){this.wake=[{x,y,t,ux:1,uy:0,power:1}];this.last={x,y,t};this.request();return;}
      if(force||!this.last||t-this.last.t>350){
        this.wake.push({x,y,t,ux:1,uy:0,power:1});this.last={x,y,t};this.kick(x,y,.65);this.request();return;
      }
      const dx=x-this.last.x,dy=y-this.last.y,d=Math.hypot(dx,dy);
      if(d<FX.spacing*.65)return;
      const ux=dx/d,uy=dy/d,n=Math.min(45,Math.max(1,Math.ceil(d/FX.spacing)));
      // Connect even fast mouse events; the newest sample is always exactly at the cursor.
      for(let i=1;i<=n;i++){
        const f=i/n,px=this.last.x+dx*f,py=this.last.y+dy*f;
        this.wake.push({x:px,y:py,t:t-(1-f)*Math.min(90,t-this.last.t),ux,uy,power:1});
      }
      if(this.wake.length>FX.maxTrail)this.wake.splice(0,this.wake.length-FX.maxTrail);
      this.kick(x,y,1);this.last={x,y,t};this.request();
    }
    kick(x,y,power){
      // Velocity impulse only on movement: even a stationary cursor releases the spring.
      const r=FX.pushRadius;
      for(const p of this.points){
        const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy);
        if(d>=r||d<.01)continue;
        const a=(1-d/r)**2*FX.push*18*power;
        p.vx+=dx/d*a;p.vy+=dy/d*a;
      }
    }
    request(){if(!this.raf&&this.visible&&!document.hidden)this.raf=requestAnimationFrame(t=>this.draw(t));}
    build(){
      this.w=this.el.clientWidth;this.h=this.el.clientHeight;if(!this.w||!this.h)return;
      this.dpr=Math.min(devicePixelRatio||1,2);
      this.canvas.width=Math.round(this.w*this.dpr);this.canvas.height=Math.round(this.h*this.dpr);
      this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);
      this.points=[];this.wake=[];this.rain=[];this.last=null;
      this.kind==="intro"?this.buildText():this.buildLogo();
      this.markPoints=this.kind==="signature"?this.points.filter(p=>p.a>.5):[];
      this.cols=Math.ceil(this.w/this.stepX)+2;this.rows=Math.ceil(this.h/this.stepY)+2;
      this.energy=new Float32Array(this.cols*this.rows);
      for(const p of this.points){p.index=Math.floor(p.y/this.stepY)*this.cols+Math.floor(p.x/this.stepX);p.dx=p.dy=p.vx=p.vy=0;}
      this.readPalette();this.el.classList.add("ll-ready");this.request();this.scheduleRain(true);
    }
    refreshTheme(){this.readPalette();this.request();}
    buildText(){
      const chinese=lang()==="zh", words=PERSONAL[lang()];
      this.stepX=chinese?13:7.5;this.stepY=13;
      this.font='11px '+getComputedStyle(this.el).fontFamily;
      // Keep the animated field clear behind the motto, including after a language change.
      const title = this.el.querySelector(".ll-title").getBoundingClientRect();
      this.clearWidth = title.width/2;
      this.clearHeight = title.height/2;
      const cols=Math.ceil(this.w/this.stepX)+1, rows=Math.ceil(this.h/this.stepY);
      for(let j=0;j<rows;j++){
        let line="", k=(j*7)%words.length;
        while(line.length<cols+15){line+=words[k]+"  ·  ";k=(k+1)%words.length;}
        const shift=Math.floor(rand(j+12)*12);
        for(let i=0;i<cols;i++){
          const seed=j*cols+i;
          this.points.push({x:i*this.stepX+this.stepX/2,y:j*this.stepY+this.stepY/2,
            ch:line[i+shift]||" ",quiet:quietGlyphs[Math.floor(rand(seed+3)*quietGlyphs.length)],r:rand(seed+1)});
        }
      }
    }
    buildLogo(){
      // Offscreen alpha mask: original angular LL ribbon + typographic wordmark.
      const mask=document.createElement("canvas");mask.width=this.w;mask.height=this.h;
      const m=mask.getContext("2d");
      m.fillStyle="#fff";
      const word = this.el.querySelector(".ll-signature-fallback span").textContent.trim();
      const style = getComputedStyle(this.el);
      const maxH=this.h*.63, icon=Math.min(this.w*.145,maxH);
      // Keep the mobile wordmark clear of the fixed back-to-top control.
      const gap=clamp(this.w*.02,10,28);
      const avail=Math.min(this.w*.8, Math.max(145,this.w-124))-icon-gap;
      let fontSize=Math.min(this.h*.60,this.w*.14);
      const font=()=>`${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
      m.font=font();
      const measured=m.measureText(word).width;
      if(measured>avail){fontSize*=avail/measured;m.font=font();}
      const metrics=m.measureText(word),tw=metrics.width;
      const left=(this.w-icon-gap-tw)/2,cy=this.h*.5;
      m.save();m.translate(left,cy-icon/2);m.scale(icon/160,icon/160);
      m.fill(new Path2D(LOGO),"evenodd");m.restore();
      const baseline=cy+(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2;
      m.fillText(word,left+icon+gap,baseline);
      const data=m.getImageData(0,0,this.w,this.h).data;
      this.stepX=this.stepY=clamp(fontSize/23,1.45,4.8);
      for(let y=this.stepY/2;y<this.h;y+=this.stepY){
        for(let x=this.stepX/2;x<this.w;x+=this.stepX){
          const a=data[(Math.floor(y)*this.w+Math.floor(x))*4+3]/255;
          const r=rand(x*11+y*31);
          this.points.push({x,y,a,r});
        }
      }
    }


    stamp(x,y,r,fn,ry=r){
      const sx=this.stepX,sy=this.stepY,cols=this.cols,rows=this.rows;
      const i0=Math.max(0,Math.floor((x-r)/sx)),i1=Math.min(cols-1,Math.ceil((x+r)/sx));
      const j0=Math.max(0,Math.floor((y-ry)/sy)),j1=Math.min(rows-1,Math.ceil((y+ry)/sy));
      for(let j=j0;j<=j1;j++){
        const dy=(j+.5)*sy-y;
        for(let i=i0;i<=i1;i++){
          const dx=(i+.5)*sx-x,v=fn(dx,dy);
          if(v<=.008)continue;
          const k=j*cols+i;
          // Max rather than summation: overlapping stamps never turn into a fat overexposed disk.
          if(v>this.energy[k])this.energy[k]=v;
        }
      }
    }
    accumulate(now){
      this.energy.fill(0);
      for(const q of this.wake){
        const a=reduced.matches?0:Math.max(0,(now-q.t)/1000),f=clamp(a/FX.wakeLife,0,1);
        // Thin point at the front, gradually widening behind it; near-tail remains brighter.
        const width=FX.tipWidth+(FX.wakeWidth-FX.tipWidth)*Math.pow(f,.78);
        const length=13+26*f;
        // 100% at the tip, 90% nominal tail strength, followed by time decay to zero.
        const strength=FX.tailBrightness+(FX.headBrightness-FX.tailBrightness)*Math.max(0,1-f/.08);
        const fade=(1-f)**1.6*q.power*strength;
        const reachX=2.2*Math.hypot(length*q.ux,width*q.uy);
        const reachY=2.2*Math.hypot(length*q.uy,width*q.ux);
        this.stamp(q.x,q.y,reachX,(dx,dy)=>{
          const along=(dx*q.ux+dy*q.uy)/length, across=(-dx*q.uy+dy*q.ux)/width;
          const z=along*along+across*across;
          if(z>4.8)return 0;
          // Subtle paired crests in the far wake, not separate circular blobs.
          const envelope=Math.exp(-z*1.3);
          const ripple=1-.24*f*(1-Math.cos(across*4.6-a*2.5))*.5;
          return envelope*fade*ripple;
        },reachY);
      }
      for(const q of this.rain){
        const a=reduced.matches?0:Math.max(0,(now-q.t)/1000),f=clamp(a/FX.rainLife,0,1);
        const radius=a*FX.rainSpeed,width=FX.rainWidth+2*a,fade=(1-f)**1.45*q.power;
        this.stamp(q.x,q.y,radius+width*3,(dx,dy)=>{
          const d=Math.hypot(dx,dy),v=(d-radius)/width;
          const lag=a-.48,secondary=lag>0?.22*Math.exp(-(((d-lag*FX.rainSpeed)/(width*.7))**2)):0;
          return fade*(.82*Math.exp(-v*v)+secondary);
        });
      }
    }
    draw(now){
      this.raf=0;if(!this.visible||!this.w||document.hidden)return;
      // 30 Hz when quiet, full animation rate while interacting.
      const active=this.wake.length||this.rain.length;
      if(!active&&!reduced.matches&&this.prev&&now-this.prev<30){this.request();return;}
      const dt=clamp((now-(this.prev||now-16))/1000,.001,.05)*FX.timeScale;this.prev=now;
      const staticMode=reduced.matches;
      this.wake=this.wake.filter(q=>now-q.t<(staticMode?650:FX.wakeLife*1000));
      this.rain=this.rain.filter(q=>now-q.t<(staticMode?650:FX.rainLife*1000));
      this.accumulate(now);
      const c=this.ctx,pal=this.palette,t=staticMode?0:now/1000;
      const scanX=((t/FX.scanPeriod)%1)*this.w*1.5-this.w*.25;
      c.clearRect(0,0,this.w,this.h);
      if(this.kind==="intro"){c.font=this.font;c.textAlign="center";c.textBaseline="middle";}
      // Render a stable lattice; motion affects position, radius and opacity only.
      for(const p of this.points){
        const e=this.energy[p.index];
        if(!staticMode){
          p.vx+=(-FX.spring*p.dx-FX.damping*p.vx)*dt;
          p.vy+=(-FX.spring*p.dy-FX.damping*p.vy)*dt;
          p.dx=clamp(p.dx+p.vx*dt,-4.5,4.5);p.dy=clamp(p.dy+p.vy*dt,-4.5,4.5);
          if(Math.abs(p.dx)+Math.abs(p.vx)<.015)p.dx=p.vx=0;
          if(Math.abs(p.dy)+Math.abs(p.vy)<.015)p.dy=p.vy=0;
        }
        const x=p.x+(staticMode?0:p.dx),y=p.y+(staticMode?0:p.dy);
        const breath=.5+.5*Math.sin(t*TAU/FX.breathPeriod+p.x*.008+p.y*.013+p.r*.8);
        const scan=staticMode?0:Math.exp(-(((p.x-scanX)/78)**2))*.065;
        if(this.kind==="intro"){
          const safeX=clamp((Math.abs(x-this.w/2)-this.clearWidth+14)/38,0,1);
          const safeY=clamp((Math.abs(y-this.h/2)-this.clearHeight+10)/17,0,1);
          const strength=e*Math.max(safeX,safeY);
          if(strength>.035&&p.ch!==" "){
            c.fillStyle=`rgba(${p.r>.89?pal.alt:pal.wave},${Math.min(1,strength)*pal.gain})`;
            c.fillText(p.ch,x,y);
          }else if(p.r<.17){
            c.fillStyle=`rgba(${pal.idle},${.045+breath*.055+p.r*.22})`;c.fillText(p.quiet,x,y);
          }
        }else{
          const a=p.a,mark=a>.10;
          // Background is a complete, normally almost invisible lattice, so a trail can cross empty space.
          const opacity=mark?(.55+breath*.15+scan+(1-(.55+breath*.15+scan))*e)*Math.max(.55,a):(.015+breath*.014+(p.r>.96?.035:0)+e*.48);
          const size=mark?this.stepX*(.30+breath*.04+e*.095)*Math.max(.55,a):this.stepX*(.055+breath*.012+e*.115);
          if(opacity<.018)continue;
          const color=e>.13?(mark&&p.r>.95?pal.glint:pal.wave):pal.dot;
          c.fillStyle=`rgba(${color},${Math.min(1,opacity*pal.gain)})`;
          c.beginPath();c.arc(x,y,size,0,TAU);c.fill();
        }
      }
      if(!staticMode)this.request();
      else if((this.wake.length||this.rain.length)&&!this.reduceTimer){
        this.reduceTimer=setTimeout(()=>{this.reduceTimer=0;this.request();},670);
      }
    }
  }
  const fields=[...document.querySelectorAll("[data-ll-field]")].map(el=>new IdentityField(el));
  new MutationObserver(()=>fields.forEach(f=>{if(f.ctx && f.kind==="intro")f.build();}))
    .observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  new MutationObserver(()=>fields.forEach(f=>{if(f.ctx)f.refreshTheme();}))
    .observe(document.body,{attributes:true,attributeFilter:["class"]});
})();
