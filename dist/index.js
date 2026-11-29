'use client';
import {createContext,memo,useContext,useState,useId,useCallback,useRef,useEffect,forwardRef,useMemo,useImperativeHandle,Fragment as Fragment$1,useLayoutEffect}from'react';import {jsxs,jsx,Fragment}from'react/jsx-runtime';var M=t=>t.split("/"),ua=new Map;function xt(t,a){let e=t.join()+a,i=ua.get(e);if(i)return i;let c="",s="";return t.forEach((r,o)=>{let p=-1;for(let l=0;l<=r.length;l++){let m=r[l];m==="#"?p<0&&(p=l):p>=0&&(c+=`M${p} ${o}h${l-p}v1h${p-l}z`,p=-1),m==="+"&&(l+o+a)%2===0&&(s+=`M${l} ${o}h1v1h-1z`);}}),ua.set(e,[c,s]),[c,s]}var v="..............",Pt={copy:M(`${v}/....########../....########../....##....##../.#######..##../.#######..##../.##...##..##../.##...######../.##...######../.##...##....../.##...##....../.#######....../.#######....../${v}`),link:M(`${v}/....##...##.../....##...##.../.############./.############./...##...##..../...##...##..../...##...##..../.############./.############./..##...##...../..##...##...../${v}/${v}`),chev:M(`${v}/${v}/${v}/${v}/...##....##.../....##..##..../.....####...../......##....../${v}/${v}/${v}/${v}/${v}/${v}`),check:M(`${v}/${v}/${v}/...........##./..........###./.........###../.##.....###.../.###...###..../..###.###...../...#####....../....###......./.....#......../${v}/${v}`),x:M(`${v}/${v}/${v}/...##....##.../...###..###.../....######..../.....####...../.....####...../....######..../...###..###.../...##....##.../${v}/${v}/${v}`),grip:M(`${v}/${v}/....##..##..../....##..##..../${v}/${v}/....##..##..../....##..##..../${v}/${v}/....##..##..../....##..##..../${v}/${v}`),plus:M(`${v}/${v}/......##....../......##....../......##....../......##....../..##########../..##########../......##....../......##....../......##....../......##....../${v}/${v}`),down:M(`${v}/......##....../......##....../......##....../......##....../......##....../..##..##..##../...##.##.##.../....######..../.....####...../......##....../${v}/${v}/${v}`),file:M(`${v}/..#######...../..##...###..../..##....###.../..##.....##.../..##.....##.../..##.....##.../..##.....##.../..##.....##.../..##.....##.../..#########.../..#########.../${v}/${v}`),dir:M(`${v}/${v}/.#####......../.##..######.../.##.......###./.############./.##........##./.##........##./.##........##./.##........##./.############./${v}/${v}/${v}`),term:M(`${v}/${v}/.##.........../..##........../...##........./....##......../...##........./..##........../.##....######./.......######./${v}/${v}/${v}/${v}`),warn:M(`${v}/......##....../......##....../.....####...../....##..##..../....##..##..../...###..###.../...###..###.../..##########../..####..####../.############./.############./${v}/${v}`),play:M(`${v}/${v}/...##........./...####......./...######...../...########.../...#########../...#########../...########.../...######...../...####......./...##........./${v}/${v}`),drag:M(`${v}/${v}/${v}/${v}/..##......##../.##........##./##..........##/##..........##/.##........##./..##......##../${v}/${v}/${v}/${v}`)},$="................",zt={eye:M(`${$}/${$}/${$}/......####....../...##########.../..####....####../.####..##..####./####..####..####/####..####..####/.####..##..####./..####....####../...++++++++++.../......++++....../${$}/${$}/${$}`),nib:M(`${$}/.......##......./......####....../.....######...../....########..../....###..###..../...####..####.../...#####.####.../...####.#####.../....###.####..../....###.###...../.....++++++...../.....++++++...../.....++++++...../${$}/${$}`),flask:M(`${$}/.....######...../......####....../......####....../......####....../.....######...../....###..###..../...###....###.../..###......###../..##++++++++##../.###++++++++###./.##++++++++++##./.##############./${$}/${$}/${$}`),bolt:M(`${$}/.........####.../........####..../.......####...../......####....../.....####......./....##########../...##########.../........####..../.......####...../......++++....../.....+++......../....++........../${$}/${$}/${$}`),lens:M(`${$}/....######....../...########...../..###++++###..../..##++++++##..../..##++++++##..../..##++++++##..../..###++++###..../...########...../....#######...../.........###..../..........###.../...........###../............##../${$}/${$}`),shield:M(`${$}/..############../..##++++++####../..##++++++####../..##++++++####../..##++++++####../..###+++++####../...##+++++###.../...###++++###.../....##++++##..../.....##++##...../......####....../.......##......./${$}/${$}/${$}`),leaf:M(`${$}/............##../.........#####../......########../....##########../...###++######../..###++#######../..##++#######.../..##+#######..../..#.######....../.#..####......../#.............../${$}/${$}/${$}/${$}`),cube:M(`${$}/${$}/.......++......./.....++++++...../...++++++++++.../..++++++++++++../..##++++++++##../..####++++####../..######.######./..######.######./..######.######./..######.######./...#####.#####../.....###.###..../${$}/${$}`),captain:M(".......##......./.......##......./..#....##....#../...#...##...#.../....#.####.#..../.....######...../....###++###..../#######++#######/#######++#######/....###++###..../.....######...../....#.####.#..../...#...##...#.../..#....##....#../.......##......./.......##.......")},za=["eye","nib","flask","bolt","lens","shield","leaf","cube"],Ha=["#2E5BFF","#C98A0B","#1E8A4C","#0E7C86","#6B4BD6","#A63A9C"],ma={review:["Review","eye","var(--captain-type-review, #2E5BFF)"],tests:["Tests","flask","var(--captain-type-tests, #1E8A4C)"],build:["Build","cube","var(--captain-type-build, #0E7C86)"],research:["Research","lens","var(--captain-type-research, #6B4BD6)"],security:["Security","shield","var(--captain-type-security, #A63A9C)"],docs:["Docs","leaf","var(--captain-type-docs, #8A6A12)"],design:["Design","nib","var(--captain-type-design, #C2410C)"],ship:["Ship","bolt","var(--captain-type-ship, #C98A0B)"]},ga=t=>{let a=0;for(let e of String(t))a=a*31+e.charCodeAt(0)>>>0;return a},pt=t=>ma[t]||[String(t),za[ga(t)%8],`var(--captain-type-${String(t).replace(/[^\w-]/g,"")}, ${Ha[ga(t)%6]})`],gt=t=>pt(t)[2];function Ht(t,a){let e=[],i=(s,r,o=2,p=2)=>{for(let l=0;l<o;l++)for(let m=0;m<p;m++)e.push(s+l,r+m);};if(t==="thinking")[1,5,9].forEach((s,r)=>i(1,s,3+Math.round(7*(.5+.5*Math.sin(a/300+r*2.1))),2));else if(t==="planning"){let s=a%2400/2400;[1,5,9].forEach((r,o)=>{i(0,r),i(4,r,Math.round(8*Math.min(1,Math.max(0,s*1.7-o*.3))),2);});}else if(t==="delegating"){i(5,5);let s=Math.round(5*(a%900/900));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([r,o])=>i(5+r*s,5+o*s));}else if(t==="working"){let s=Math.floor(a%2400/600);[[0,0],[10,0],[10,10],[0,10]].forEach(([r,o],p)=>{p<=s&&i(r,o);}),i(5,5);}else if(t==="reviewing"){for(let s=1;s<=10;s++)e.push(s,0,s,11);for(let s=1;s<=10;s++)e.push(1,s,10,s);i(3,2+Math.floor(a%1600/200),6,1);}else if(t==="done")[[0,6],[1,7],[2,8],[3,9],[4,8],[5,7],[6,6],[7,5],[8,4],[9,3],[10,2]].slice(0,Math.ceil(a/30)).forEach(([s,r])=>i(s,r));else if(t==="waiting"){for(let r=1;r<=10;r++)e.push(r,1,r,8);for(let r=2;r<=7;r++)e.push(0,r,11,r);e.push(2,9,3,9,2,10);let s=Math.floor(a/400)%4;[3,5,7].forEach((r,o)=>{o<s&&i(r,4,2,2);});}else i(5,5);let c="";for(let s=0;s<e.length;s+=2){let r=e[s],o=e[s+1];r>=0&&o>=0&&r<12&&o<12&&(c+=`M${r} ${o}h1v1h-1z`);}return c}var at=typeof document<"u",U=at?useLayoutEffect:useEffect,Nt=()=>at&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,T=(...t)=>t.filter(Boolean).join(" "),Tt=new Set,Ot=0;function ka(t){Tt.forEach(a=>a(t)),Ot=Tt.size?requestAnimationFrame(ka):0;}function Vt(t){return Tt.add(t),!Ot&&at&&(Ot=requestAnimationFrame(ka)),()=>{Tt.delete(t);}}var G=t=>"$"+(t||0).toFixed(2),ct=t=>{let a=Math.max(0,Math.floor(t/1e3)),e=Math.floor(a/60);return e>=60?`${Math.floor(e/60)}h ${e%60}m`:e?`${e}m ${a%60}s`:`${a}s`},st=t=>{let a=Math.max(0,Math.floor(t/1e3));return `${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`},nt=(t,a)=>`${t.toLocaleString("en")} ${a}${t===1?"":"s"}`,ba=t=>{let a=0;for(let e of t)a=a*31+e.charCodeAt(0)>>>0;return a=a%2147483646+1,()=>(a=a*16807%2147483647)/2147483647},ft={thinking:"Thinking",planning:"Planning",delegating:"Handing out",working:"Agents working",waiting:"Needs you",reviewing:"Reviewing",done:"Done"},ja=["text","thinking","plan","swarm","diff","files","terminal","preview","tests","timeline","conflict","choice","cost","diagram"],Oa=["thinking","planning","delegating","working","waiting","reviewing","done"],fa={terminal:{working:"Running"},tests:{working:"Running"},diff:{working:"Writing"},files:{working:"Writing"},preview:{working:"Building",reviewing:"Checking"}},Et={plan:"Plan",swarm:"Swarm",diff:"Changes",files:"Files",terminal:"Terminal",preview:"Preview",tests:"Tests",timeline:"What each agent did",conflict:"Two agents disagree",choice:"Pick one",cost:"Cost",diagram:"Diagram"},Bt=(t,a)=>fa[t.type]&&fa[t.type][a]||ft[a],Ka="import|from|export|default|const|let|var|function|return|if|else|await|async|new|class|extends|type|interface|true|false|null|undefined|try|catch|throw|for|of|in|while|switch|case|break|as|void|this|typeof",Va=[["c",String.raw`\/\/.*|\/\*[^]*?\*\/`],["s",String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`+"`(?:[^`\\\\]|\\\\.)*`"],["k",String.raw`\b(?:${Ka})\b`],["n",String.raw`#[0-9a-fA-F]{3,8}\b|\b\d[\d_.]*(?:px|ms|s|%)?\b`],["t",String.raw`<\/?[A-Za-z][\w.]*|\/?>`],["f",String.raw`[A-Za-z_$][\w$]*(?=\()`],["p",String.raw`[\w-]+(?=\??:\s)`]],jt={};function qa(t){if(jt[t])return jt[t];let a=Va.filter(([e])=>!(t==="sh"&&(e==="p"||e==="t"||e==="c"))&&!(t==="css"&&(e==="k"||e==="t"))&&!(t==="json"&&(e==="k"||e==="t"||e==="f")));return t==="sh"&&a.unshift(["c",String.raw`(?:^|\s)#.*`],["p",String.raw`\s--?[\w-]+`]),jt[t]=[new RegExp(a.map(([,e])=>`(${e})`).join("|"),"g"),a.map(([e])=>e)]}var yt=new Map;function qt(t,a){let e=a+"\0"+t,i=yt.get(e);if(i)return i;let[c,s]=qa(a),r=[],o=0,p;for(c.lastIndex=0;p=c.exec(t);){if(!p[0].length){c.lastIndex++;continue}let l=1;for(;p[l]===void 0;)l++;p.index>o&&r.push([0,t.slice(o,p.index)]),r.push([s[l-1],p[0]]),o=p.index+p[0].length;}return o<t.length&&r.push([0,t.slice(o)]),yt.size>4e3&&yt.clear(),yt.set(e,r),r}var xa=t=>({ts:"ts",tsx:"tsx",js:"ts",jsx:"tsx",mjs:"ts",css:"css",json:"json",sh:"sh"})[String(t||"").split(".").pop()||""]||"ts";function Yt(t){let a={kids:new Map,files:[]};t.forEach((c,s)=>{let r=c.path.split("/"),o=r.pop()||c.path,p=a;for(let l of r)p.kids.has(l)||p.kids.set(l,{kids:new Map,files:[]}),p=p.kids.get(l);p.files.push({...c,name:o,i:s,depth:0});});let e=[],i=(c,s)=>{for(let[r,o]of c.kids){let p=r,l=o;for(;!l.files.length&&l.kids.size===1;){let[m,g]=[...l.kids][0];p+="/"+m,l=g;}e.push({dir:true,name:p,depth:s}),i(l,s+1);}for(let r of c.files)e.push({...r,depth:s});};return i(a,0),e}var va=t=>st(t);function _t(t){switch(t.type){case "text":case "thinking":return t.text||"";case "plan":return (t.title?t.title+`
`:"")+(t.steps||[]).map(a=>`- ${a.title} (${a.agents||1} ${a.type})`).join(`
`);case "swarm":return (t.lanes||[]).map(a=>`${a.title}
`+a.agents.map(e=>`  ${e.id}: ${e.state}${e.step?" \xB7 "+e.step:""}`).join(`
`)).join(`
`);case "diff":return (t.files||[]).map(a=>`--- a/${a.path}
+++ b/${a.path}
`+a.hunks.map(e=>`@@ -${e.at?e.at[0]:1} +${e.at?e.at[1]:1} @@
`+e.lines.map(([i,c])=>i+c).join(`
`)).join(`
`)).join(`
`);case "files":return (t.files||[]).map(a=>`${a.path} +${a.add||0} -${a.del||0}`).join(`
`);case "terminal":return `$ ${t.cmd}
${(t.lines||[]).join(`
`)}`;case "preview":return t.url||"";case "tests":return `${t.passed??0} passed, ${t.failed||0} failed, ${t.skipped||0} skipped`+(t.failures||[]).map(a=>`
\u2717 ${a.name}: ${a.message||""}`).join("");case "timeline":return (t.lanes||[]).map(a=>`${a.agent.id}: `+a.spans.map(e=>`${e.label||""} ${va(e.t0)}-${va(e.t1)}`).join(", ")).join(`
`);case "conflict":return `${t.question}
A (${t.a.agent.id}): ${t.a.title}
B (${t.b.agent.id}): ${t.b.title}`;case "choice":return `${t.question||""}
`+(t.options||[]).map((a,e)=>`${e+1}. ${a.label}${a.detail?": "+a.detail:""}`).join(`
`);case "cost":return `${G(t.spent)}${t.cap?" of "+G(t.cap):""}
`+(t.items||[]).map(a=>`${a.type}: ${G(a.cost)}`).join(`
`);case "diagram":return (t.edges||[]).map(a=>`${a.from} -> ${a.to}${a.label?" ("+a.label+")":""}`).join(`
`);default:return ""}}function wa(t,a,e="Captain"){let i=t.title||Et[t.type]||t.type;return a==="waiting"?t.type==="swarm"&&t.ask?`${t.ask.from.id} asks: ${t.ask.text} Answers: ${t.ask.options.join(", ")}.`:t.type==="conflict"?`${t.question} ${t.a.agent.id}: ${t.a.title}. ${t.b.agent.id}: ${t.b.title}.`:t.type==="choice"?`${t.question||"Pick one"}: ${t.options.map(c=>c.label).join(", ")}.`:`${i} needs you.`:a==="done"?t.type==="text"?`${e}: ${t.text.length>280?t.text.slice(0,277)+"\u2026":t.text}`:t.type==="tests"?`Tests: ${t.passed??0} passed${t.failed?`, ${t.failed} failed`:""}.`:t.type==="thinking"?"":`${i} done.`:`${i}: ${Bt(t,a)}.`}var ha=new WeakMap,Ya={text:64,thinking:36,plan:260,swarm:220,diff:420,files:180,terminal:200,preview:460,tests:180,timeline:220,conflict:280,choice:220,cost:160,diagram:300},_a=t=>t.role==="you"?64:t.role==="captain"?72+(t.blocks||[]).reduce((a,e)=>a+(Ya[e.type]||120),0):40,Wt=t=>{let a=ha.get(t);return a==null&&ha.set(t,a=_a(t)),a};function ya(t,a){let e=t.length,i=new Float64Array(e+1);for(let c=0;c<e;c++){let s=t[c];i[c+1]=i[c]+(a.get(s.id)||Wt(s));}return i}function Kt(t,a){let e=0,i=t.length-1;for(;e<i;){let c=e+i>>1;t[c+1]<=a?e=c+1:i=c;}return e}function $a(t,a=50){let e=[];for(let i=t.length-1;i>=0&&e.length<a;i--){let c=t[i];if(c.role==="captain"&&c.state!=="done")for(let s of c.blocks||[])s.state==="waiting"&&e.push([i,s.id]);}return e}function Ut(t,a=800){let e=useRef(null),i=useRef(null),c=useRef(new Map),[s,r]=useState(0),[o,p]=useState({top:0,h:800}),l=useRef(true),m=useRef(false),[g,w]=useState(false),b=useRef(t.length),x=useRef(0),A=useRef(false),C=useRef(void 0),I=useRef(new Set),[Y,K]=useState(false);useEffect(()=>()=>clearTimeout(C.current),[]);let P=useRef(new Set),D=useRef(null);if(D.current!==t){let h=D.current;if(h&&h.length&&t.length>h.length&&t[0]&&h[0]&&t[0].id===h[0].id){for(let y=h.length;y<t.length;y++)P.current.add(t[y].id);P.current.size>400&&(P.current=new Set([...P.current].slice(-200)));}else (!h||!t[0]||!h[0]||t[0].id!==h[0].id)&&(P.current=new Set);D.current=t;}let f=useMemo(()=>ya(t,c.current),[t,s]),u=f[t.length],k=Math.max(0,Kt(f,o.top-a)),E=Math.min(t.length,Kt(f,o.top+o.h+a)+1),B=useMemo(()=>at&&typeof ResizeObserver<"u"?new ResizeObserver((h,y)=>{let N=false,F=0,S=e.current;if(S){for(let Q of h){let tt=Q.target;if(!tt.isConnected){y.unobserve(tt);continue}if(tt.hasAttribute("data-skim"))continue;let Ft=tt.getAttribute("data-id");if(!Ft)continue;let ut=Math.round(Q.borderBoxSize&&Q.borderBoxSize[0]?Q.borderBoxSize[0].blockSize:tt.offsetHeight),Lt=c.current.get(Ft);Lt!==ut&&(c.current.set(Ft,ut),N=true,!l.current&&tt.offsetTop+(Lt||ut)<S.scrollTop&&(F+=ut-(Lt||ut)));}N&&(m.current?S.scrollTop=S.scrollHeight:F&&(S.scrollTop+=F),r(Q=>Q+1));}}):null,[]);useEffect(()=>()=>{B&&B.disconnect();},[B]),U(()=>{let h=i.current;if(!h)return;let y=h.children,N=new Set;for(let F=0;F<y.length;F++){let S=y[F];B&&!S.__ct&&(S.__ct=1,B.observe(S)),S.hasAttribute("data-skim")||N.add(S.getAttribute("data-id")||"");}I.current=N;});let J=useCallback(()=>{let h=e.current;if(!h)return;let y=Math.abs(h.scrollTop-x.current)>h.clientHeight;x.current=h.scrollTop,y&&(A.current||(A.current=true,K(true)),clearTimeout(C.current),C.current=setTimeout(()=>{A.current=false,K(false);},140));let N=h.scrollHeight-h.scrollTop-h.clientHeight<48;m.current&&(N?m.current=false:N=true),l.current=N,w(!N),N&&(b.current=1/0);let F=at&&innerHeight>0?Math.min(h.clientHeight,innerHeight):h.clientHeight;p(S=>Math.abs(S.top-h.scrollTop)<1&&S.h===F?S:{top:h.scrollTop,h:F});},[]);U(()=>{let h=e.current;if(!h)return;let y=typeof ResizeObserver<"u"?new ResizeObserver(()=>{l.current&&(h.scrollTop=h.scrollHeight),J();}):null;y&&y.observe(h);let N=()=>{m.current=false;};return h.addEventListener("wheel",N,{passive:true}),h.addEventListener("touchstart",N,{passive:true}),h.addEventListener("pointerdown",N),h.scrollTop=h.scrollHeight,J(),()=>{y&&y.disconnect(),h.removeEventListener("wheel",N),h.removeEventListener("touchstart",N),h.removeEventListener("pointerdown",N);}},[]),U(()=>{let h=e.current;h&&l.current&&(h.scrollTop=h.scrollHeight);},[t,s]),l.current&&(b.current=t.length);let Z=Math.max(0,t.length-Math.min(b.current,t.length)),j=useCallback((h,y,N)=>{let F=e.current;F&&(F.scrollTo({top:Math.max(0,f[h]-24),behavior:N&&!Nt()?"smooth":"auto"}),y&&setTimeout(()=>{let S=F.querySelector(`[data-block="${CSS.escape(y)}"]`);if(!S)return;let Q=S.getBoundingClientRect(),tt=F.getBoundingClientRect();F.scrollTop+=Q.top-tt.top-24,S.classList.remove("ct-hit"),S.offsetWidth,S.classList.add("ct-hit"),S.focus({preventScroll:true});},N?420:60));},[f]),_=useCallback((h,y=true)=>{let N=t.findIndex(F=>F.id===h||F.role==="captain"&&(F.blocks||[]).some(S=>S.id===h));N>=0&&j(N,t[N].id===h?null:h,y);},[t,j]),W=useCallback((h=true)=>{let y=e.current;if(!y)return;l.current=true,m.current=true;let N=y.scrollHeight-y.scrollTop-y.clientHeight>y.clientHeight*3;y.scrollTo({top:y.scrollHeight,behavior:h&&!N&&!Nt()?"smooth":"auto"}),w(false);},[]),rt=useMemo(()=>$a(t),[t]).filter(([h])=>f[h]>o.top+o.h-80),ot=[];for(let h=k;h<E;h++){let y=t[h],N=Y&&!I.current.has(y.id);ot.push({message:y,fresh:P.current.has(y.id),skim:N,height:N?c.current.get(y.id)||Wt(y):void 0});}return {scrollRef:e,onScroll:J,rowsRef:i,padTop:f[k],padBottom:u-f[E],start:k,rows:ot,atBottom:!g,unseen:Z,waitingBelow:rt,scrollToIndex:j,scrollToBlock:_,scrollToEnd:W}}function Gt(t,a="Captain"){let e=useRef(new Map),[i,c]=useState([]),s=useRef(true);return useEffect(()=>{let r=[];for(let o=Math.max(0,t.length-6);o<t.length;o++){let p=t[o];if(p.role!=="captain")continue;let l=p,m=l.state||"done",g="turn:"+l.id,w=m;e.current.get(g)!==w&&(e.current.set(g,w),m!=="done"&&m!=="waiting"&&r.push(`${l.name||a}: ${ft[m]}.`));for(let b of l.blocks||[]){let x=b.state||"done",A=x+(b.type==="text"&&b.streaming?":s":""),C="b:"+b.id;if(e.current.get(C)!==A&&(e.current.set(C,A),!(b.type==="text"&&b.streaming)&&(x==="waiting"||x==="done"))){let I=wa(b,x,l.name||a);I&&r.push(I);}}}if(e.current.size>2e3&&(e.current=new Map([...e.current].slice(-500))),s.current){s.current=false;return}r.length&&c(o=>[...o,...r].slice(-8));},[t,a]),i}async function Ct(t){try{return await navigator.clipboard.writeText(t),!0}catch{return  false}}var ht=t=>t,Mt=createContext({act:()=>{},name:"Captain"});function z({i:t,s:a=14}){let e=Pt[t];if(!e)return null;let[i,c]=xt(e,0);return jsxs("svg",{className:"ct-i",width:a,height:a,viewBox:`0 0 ${e[0].length} ${e.length}`,shapeRendering:"crispEdges","aria-hidden":"true",focusable:"false",children:[jsx("path",{d:i}),c&&jsx("path",{d:c,opacity:.5})]})}var q=memo(function({type:a,work:e,s:i=16,ink:c}){let s=a==="captain",r=s?null:pt(a),o=zt[s?"captain":r[1]],[p,l]=xt(o,0),m=xt(o,1)[1];return jsxs("svg",{className:T("ct-mk",e&&"work"),width:i,height:i,viewBox:"0 0 16 16",shapeRendering:"crispEdges",style:s||c?void 0:{color:r[2]},"aria-hidden":"true",focusable:"false",children:[jsx("path",{d:p}),jsx("path",{className:"p0",d:l}),jsx("path",{className:"p1",d:m})]})});function dt({s:t}){let a=useRef(null);return U(()=>{let e=a.current;if(!e)return;let i=performance.now(),c=Nt(),s="",r=0,o=p=>{let l=Ht(t,c?t==="done"?1e4:0:Math.floor((p-i)/100)*100);l!==s&&e.setAttribute("d",s=l);};if(o(i),!c)return Vt(p=>{t==="done"&&++r>30||o(p);})},[t]),jsx("svg",{className:"ct-sg","data-s":t,width:12,height:12,viewBox:"0 0 12 12",shapeRendering:"crispEdges","aria-hidden":"true",focusable:"false",children:jsx("path",{ref:a})})}function kt({at:t,fmt:a=ct}){let e=useRef(null);return U(()=>{let i="",c=()=>{let s=a(Date.now()-t);s!==i&&e.current&&(e.current.textContent=i=s);};return c(),Vt(c)},[t,a]),jsx("span",{ref:e,className:"ct-num"})}var Za=/(\*\*[^*]+\*\*|`[^`]+`|#\d+\b|\[[^\]]+\]\([^)]+\))/g,Qa=/^(https?:|mailto:|\/|#|\.)/i;function tn(t,a,e,i){t.split(Za).forEach((c,s)=>{if(!c)return;let r=i.length,o=e!=null&&a.w++>=e?"ct-nw":void 0;if(s%2){if(c[0]==="*")i.push(jsx("b",{className:o,children:c.slice(2,-2)},r));else if(c[0]==="`")i.push(jsx("code",{className:o,children:c.slice(1,-1)},r));else if(c[0]==="#")i.push(jsx("span",{className:T("ct-ref",o),children:c},r));else {let p=/\[([^\]]+)\]\(([^)]+)\)/.exec(c),l=p[2].trim();i.push(Qa.test(l)?jsx("a",{className:o,href:l,target:"_blank",rel:"noreferrer noopener",children:p[1]},r):jsx("span",{className:o,children:p[1]},r));}return}if(e==null){i.push(c);return}c.split(/(\s+)/).forEach(p=>{if(p){if(/^\s+$/.test(p)){i.push(p);return}i.push(a.w++>=e?jsx("span",{className:"ct-nw",children:p},i.length):p);}});});}function vt({text:t,streaming:a}){let e=useRef(0),i={w:0},s=String(t||"").split(/\n{2,}/).map((o,p)=>{let l=[];return tn(o,i,a?e.current:null,l),jsx("p",{children:l},p)}),r=i.w;return useEffect(()=>{e.current=a?r:0;}),jsxs(Fragment,{children:[s,a&&jsx("span",{className:"ct-caret","aria-hidden":"true"})]})}var Rt=memo(function({text:a,lang:e}){return jsx(Fragment,{children:qt(a,e).map(([i,c],s)=>i?jsx("span",{className:"k"+i,children:c},s):c)})}),Na={text:[[92],[100],[64]],thinking:[[70],[86]],plan:[[44,"h"],[72],[58],[80],[40]],swarm:[[30,"h"],["cells",9],["cells",6],["cells",12]],diff:[[38,"h"],["code",9]],files:[[30,"h"],[46],[52],[38],[44]],terminal:[["code",5]],preview:[["win"]],tests:[[24,"big"],["cells",40]],timeline:[["bars",4]],conflict:[["two"]],choice:[[54,"h"],[70],[62],[66]],cost:[[20,"big"],[100,"bar"]],diagram:[["nodes"]]};function an({type:t,id:a}){let e=ba(a+t),i=Na[t]||Na.text;return jsx("div",{className:"ct-gh","aria-hidden":"true",children:i.map(([c,s],r)=>{let o=Number(s)||0;return c==="cells"?jsx("div",{className:"ct-gcells",children:Array.from({length:o},(p,l)=>jsx("i",{style:{animationDelay:l*40+"ms"}},l))},r):c==="code"?jsx("div",{className:"ct-gcode",children:Array.from({length:o},(p,l)=>jsx("i",{style:{width:20+e()*60+"%",marginInlineStart:(l%3?16:0)+"px"}},l))},r):c==="bars"?jsx("div",{className:"ct-gbars",children:Array.from({length:o},(p,l)=>jsx("i",{style:{marginInlineStart:e()*40+"%",width:20+e()*40+"%"}},l))},r):c==="win"?jsxs("div",{className:"ct-gwin",children:[jsx("i",{}),jsx("b",{}),jsx("b",{}),jsx("b",{})]},r):c==="two"?jsx("div",{className:"ct-gtwo",children:[[50,70,40],[60,40,66]].map((p,l)=>jsx("div",{className:"ct-gcode",children:p.map((m,g)=>jsx("i",{style:{width:m+"%"}},g))},l))},r):c==="nodes"?jsxs("div",{className:"ct-gnodes",children:[jsx("i",{}),jsx("i",{}),jsx("i",{}),jsx("i",{})]},r):jsx("i",{className:T("ct-gl",s&&"g"+s),style:{width:c+"%"}},r)})})}function Ba({kind:t,onClick:a,children:e,k:i,tip:c,disabled:s}){return jsxs("button",{type:"button",className:T("ct-b",t&&"ct-b-"+t),onClick:a,"data-tip":c,disabled:s,children:[i&&jsx("kbd",{"aria-hidden":"true",children:i}),e]})}var H=Ba,Zt=({add:t,del:a})=>jsxs("span",{className:"ct-pm",children:[t?jsxs("i",{className:"a",children:[jsx("span",{className:"ct-sr",children:"added "}),"+",t]}):null,a?jsxs("i",{className:"d",children:[jsx("span",{className:"ct-sr",children:"removed "}),"\u2212",a]}):null]});function nn({block:t}){return jsx("div",{className:"ct-prose",children:jsx(vt,{text:t.text,streaming:t.streaming})})}function en({block:t,state:a,turn:e}){let[i,c]=useState(false),s=a!=="done",r=useRef(null),o=useId();return U(()=>{s&&r.current&&(r.current.scrollTop=r.current.scrollHeight);}),s?jsxs("div",{className:"ct-think live",children:[e!=="thinking"&&jsxs("div",{className:"ct-think-h",children:[jsx(dt,{s:"thinking"}),jsx("span",{children:"Thinking"}),t.since&&jsx(kt,{at:t.since})]}),jsx("div",{className:"ct-think-t",ref:r,children:jsx(vt,{text:t.text,streaming:true})})]}):jsxs("div",{className:"ct-think",children:[jsxs("button",{type:"button",className:"ct-think-h",onClick:()=>c(!i),"aria-expanded":i,"aria-controls":o,children:[jsx("span",{children:t.ms?`Thought for ${ct(t.ms)}`:"Thought"}),jsx("span",{className:T("ct-chev",i&&"open"),children:jsx(z,{i:"chev",s:12})})]}),jsx("div",{id:o,className:"ct-think-t open",hidden:!i,children:i&&jsx(vt,{text:t.text})})]})}function rn({block:t,state:a,act:e}){let[i,c]=useState(t.steps||[]),[s,r]=useState(null),[o,p]=useState(null),[l,m]=useState(""),g=useRef(null);useEffect(()=>{c(t.steps||[]);},[t.steps]);let w=a==="waiting",b=useRef([]),x=useRef(i);x.current=i;let A=(f,u)=>{x.current=f,c(f),e(u,f);},C=(f,u)=>{let k=x.current;if(u<0||u>=k.length||u===f)return;let E=k.slice(),B=E.splice(f,1)[0];E.splice(u,0,B),A(E,"reorder"),m(`${B.title}, step ${u+1} of ${E.length}`);},I=(f,u)=>{if(!w||f.button!==0)return;f.preventDefault();let k=f.clientY,E=b.current.map(j=>j?j.getBoundingClientRect():{top:0,height:40}),B=u,J=j=>{let _=j.clientY-k,W=E[u].top+E[u].height/2+_;B=E.reduce((it,rt,ot)=>it+(ot!==u&&rt.top+rt.height/2<W?1:0),0),p({i:u,dy:_,to:B});},Z=()=>{removeEventListener("pointermove",J),removeEventListener("pointerup",Z),removeEventListener("pointercancel",Z),p(null),C(u,B);};addEventListener("pointermove",J),addEventListener("pointerup",Z),addEventListener("pointercancel",Z);},Y=(f,u)=>{let k=f.key==="ArrowUp"?u-1:f.key==="ArrowDown"?u+1:f.key==="Home"?0:f.key==="End"?i.length-1:-2;k!==-2&&(f.preventDefault(),f.stopPropagation(),g.current=i[u].id,C(u,k));};useEffect(()=>{if(!g.current)return;let f=i.findIndex(k=>k.id===g.current);g.current=null;let u=b.current[f]?.querySelector(".ct-grip");u&&u.focus();},[i]);let K=f=>{if(!o||f===o.i)return 0;let u=b.current[o.i]?.offsetHeight||40;return o.to>o.i&&f>o.i&&f<=o.to?-u:o.to<o.i&&f<o.i&&f>=o.to?u:0},P=(f,u)=>{r(null),u=u.trim();let k=x.current,E=k.find(B=>B.id===f);u&&E&&u!==E.title&&A(k.map(B=>B.id===f?{...B,title:u}:B),"edit");},D=i.reduce((f,u)=>f+(u.agents||1),0);return jsxs("div",{className:T("ct-plan",w&&"live",o&&"dragging"),children:[jsx("ol",{className:"ct-plan-l","aria-label":"Steps",children:i.map((f,u)=>jsxs("li",{ref:k=>{b.current[u]=k;},className:T("ct-step",o&&o.i===u&&"lift"),style:ht({transform:o?`translateY(${o.i===u?o.dy:K(u)}px)`:void 0,"--d":u*70+"ms"}),children:[w?jsx("button",{type:"button",className:"ct-grip",onPointerDown:k=>I(k,u),onKeyDown:k=>Y(k,u),"aria-label":`Move ${f.title}. Step ${u+1} of ${i.length}. Arrow keys move it.`,"data-tip":"Drag to reorder",children:jsx(z,{i:"grip"})}):jsx("span",{className:"ct-tick","aria-hidden":"true",children:a==="done"?jsx(z,{i:"check"}):jsx("i",{})}),s===f.id?jsx("input",{className:"ct-step-in","aria-label":"Step title",autoFocus:true,defaultValue:f.title,onBlur:k=>P(f.id,k.currentTarget.value),onKeyDown:k=>{k.key==="Enter"&&k.currentTarget.blur(),k.key==="Escape"&&r(null),k.stopPropagation();}}):w?jsx("button",{type:"button",className:"ct-step-t",onClick:()=>r(f.id),"aria-label":`${f.title}. Edit`,children:f.title}):jsx("span",{className:"ct-step-t",children:f.title}),jsxs("span",{className:"ct-step-a",children:[jsx(q,{type:f.type}),jsx("span",{className:"ct-sr",children:pt(f.type)[0]}),jsx("span",{className:"ct-x",children:(f.agents||1)>1?"\xD7"+f.agents:""})]}),w&&jsx("button",{type:"button",className:"ct-step-rm","aria-label":`Remove ${f.title}`,"data-tip":"Remove step",onClick:()=>A(x.current.filter(k=>k.id!==f.id),"edit"),children:jsx(z,{i:"x",s:12})})]},f.id))}),jsx("span",{className:"ct-sr","aria-live":"assertive",children:l}),w&&jsxs("div",{className:"ct-acts",children:[jsxs(H,{kind:"ink",k:"\u21B5",onClick:()=>e("approve",i),children:["Approve and start ",nt(D,"agent")]}),jsxs(H,{onClick:()=>{let f="s"+Date.now().toString(36),u=[...x.current,{id:f,title:"New step",type:"build",agents:1}];x.current=u,c(u),r(f);},children:[jsx(z,{i:"plus",s:12}),"Add step"]})]})]})}var Xt={queued:"Queued",working:"Working",needs:"Needs you",failed:"Failed, retrying",done:"Done"};function cn({block:t,state:a,act:e}){let[i,c]=useState(null),s=t.lanes||[],r=s.reduce((l,m)=>l+m.agents.length,0)>120,o=0,p=t.ask;return jsxs("div",{className:T("ct-swarm",r&&"big",a==="delegating"&&"fan"),children:[s.map(l=>{let m=i?l.agents.find(g=>g.id===i):void 0;return jsxs("div",{className:"ct-lane",role:"group","aria-label":l.title,children:[jsx("div",{className:"ct-lane-t","aria-hidden":"true",children:l.title}),jsx("div",{className:"ct-cells",children:l.agents.map(g=>jsx("button",{type:"button",className:T("ct-cell",g.state),style:ht({"--h":gt(g.type),"--d":o++*45%1400+"ms"}),"data-tip":r?void 0:`${g.id} \xB7 ${Xt[g.state]||g.state}`,"aria-pressed":i===g.id,"aria-label":`${g.id}, ${Xt[g.state]||g.state}`,onClick:()=>c(i===g.id?null:g.id),children:!r&&jsx(q,{type:g.type,work:g.state==="working",ink:g.state==="done"||g.state==="needs"})},g.id))}),m&&jsxs("div",{className:"ct-agent-line",children:[jsx(q,{type:m.type,s:14}),jsx("b",{children:m.id}),jsx("span",{children:m.step||Xt[m.state]}),m.ms!=null&&jsx("span",{className:"ct-dim",children:st(m.ms)})]})]},l.id)}),p&&a==="waiting"&&jsxs("div",{className:"ct-ask",children:[jsxs("div",{className:"ct-ask-q",children:[jsx(q,{type:p.from.type,s:14}),jsx("b",{children:p.from.id}),jsx("span",{children:p.text})]}),jsx("div",{className:"ct-acts",children:p.options.map((l,m)=>jsx(H,{kind:m?void 0:"ink",k:String(m+1),onClick:()=>e("answer",l),children:l},l))})]})]})}function sn(t){let a=0,e={};for(let i of t.lanes||[])for(let c of i.agents)a++,e[c.state]=(e[c.state]||0)+1;return jsxs(Fragment,{children:[nt(a,"agent"),e.working?` \xB7 ${e.working} working`:"",e.done?` \xB7 ${e.done} done`:"",e.failed?` \xB7 ${e.failed} retrying`:"",e.needs?jsxs("span",{className:"ct-acc",children:[" \xB7 ",e.needs," needs you"]}):""]})}function Ca({files:t,sel:a,onSel:e,by:i}){let c=useMemo(()=>Yt(t),[t]);return jsx("ul",{className:"ct-tree","aria-label":"Files",children:c.map((s,r)=>{let o={paddingInlineStart:8+s.depth*16};if(s.dir)return jsxs("li",{className:"ct-tr dir",style:o,children:[jsx(z,{i:"dir",s:12}),jsx("span",{children:s.name})]},"d"+r);let p=jsxs(Fragment,{children:[i&&s.by?jsx(q,{type:s.by.type,s:12}):jsx(z,{i:"file",s:12}),jsx("span",{className:"n",children:s.name}),jsx(Zt,{add:s.add,del:s.del})]});return jsx("li",{children:e?jsx("button",{type:"button",className:"ct-tr",style:o,"aria-current":a===s.i?"true":void 0,onClick:()=>e(s.i),children:p}):jsx("span",{className:"ct-tr",style:o,children:p})},s.path)})})}function on({block:t,state:a}){return jsx("div",{className:"ct-well ct-files",children:jsx(Ca,{files:t.files||[],by:a==="delegating"})})}function pn({hk:t,lang:a,note:e}){let i=t.at?t.at[0]:1,c=t.at?t.at[1]:1;return jsxs(Fragment,{children:[t.skip?jsxs("div",{className:"ct-skip",children:[jsx(z,{i:"drag",s:12}),t.skip," unchanged lines"]}):null,t.lines.map(([s,r],o)=>{let p=s==="+"?"":i++,l=s==="-"?"":c++;return jsxs(Fragment$1,{children:[jsxs("div",{className:T("ct-ln",s==="+"&&"add",s==="-"&&"del"),children:[jsx("span",{className:"o","aria-hidden":"true",children:p}),jsx("span",{className:"o","aria-hidden":"true",children:l}),jsx("span",{className:"sg",children:s===" "?"":s==="-"?jsxs(Fragment,{children:[jsx("span",{"aria-hidden":"true",children:"\u2212"}),jsx("span",{className:"ct-sr",children:"removed"})]}):jsxs(Fragment,{children:[jsx("span",{"aria-hidden":"true",children:"+"}),jsx("span",{className:"ct-sr",children:"added"})]})}),jsx("code",{children:jsx(Rt,{text:r,lang:a})})]}),e&&e.line===o&&jsxs("div",{className:"ct-note",role:"note",children:[jsx(q,{type:e.by.type,s:14}),jsx("b",{children:e.by.id}),jsx("span",{children:e.text})]})]},o)})]})}function ln({block:t,state:a,act:e}){let i=t.files||[],[c,s]=useState(0),[r,o]=useState(false),p=i[Math.min(c,i.length-1)];if(!p)return null;let l=xa(p.path),m=p.hunks.reduce((b,x)=>b+x.lines.length,0),g=r?1e9:28,w=p.hunks.map(b=>{let x=Math.max(0,Math.min(b.lines.length,g));return g-=x,x<b.lines.length?{...b,lines:b.lines.slice(0,x)}:b}).filter(b=>b.lines.length);return jsxs(Fragment,{children:[jsxs("div",{className:T("ct-diff",i.length>1&&"two"),children:[i.length>1&&jsx(Ca,{files:i,sel:c,onSel:s,by:a==="delegating"}),jsxs("div",{className:"ct-code",children:[jsxs("div",{className:"ct-code-h",children:[jsx("span",{children:p.path}),jsx(Zt,{add:p.add,del:p.del})]}),jsx("div",{className:"ct-code-b",dir:"ltr",tabIndex:0,"aria-label":`Changes to ${p.path}`,children:w.map((b,x)=>jsx(pn,{hk:b,lang:l,note:a==="reviewing"&&x===0?t.note:null},x))}),m>28&&jsx("button",{type:"button",className:"ct-more",onClick:()=>o(!r),"aria-expanded":r,children:r?"Show less":`Show all ${m} lines`})]})]}),a==="waiting"&&jsxs("div",{className:"ct-acts",children:[jsx(H,{kind:"ink",k:"\u21B5",onClick:()=>e("accept"),children:"Accept changes"}),jsx(H,{onClick:()=>e("changes"),children:"Ask for changes"})]})]})}function dn({block:t,state:a,act:e}){let[i,c]=useState(false),s=t.lines||[],r=a!=="done"&&a!=="waiting"&&t.exit==null,o=i?s:s.slice(-5);return jsxs(Fragment,{children:[jsxs("div",{className:"ct-term",dir:"ltr",children:[jsxs("div",{className:"ct-term-c",children:[jsx("span",{className:"ct-pr","aria-hidden":"true",children:"$"}),jsx("code",{children:jsx(Rt,{text:t.cmd||"",lang:"sh"})})]}),s.length>5&&jsx("button",{type:"button",className:"ct-term-more",onClick:()=>c(!i),"aria-expanded":i,children:i?"Fewer lines":`${s.length-5} earlier lines`}),a!=="waiting"&&jsxs("pre",{className:"ct-term-o",children:[o.map((p,l)=>jsx("span",{className:/error|fail|✗/i.test(p)?"e":/✓|pass|ok\b|ready/i.test(p)?"g":void 0,children:p||" "},l)),r&&jsx("span",{className:"ct-caret","aria-hidden":"true"})]}),jsx("div",{className:"ct-term-f",children:r?jsxs(Fragment,{children:[jsx("span",{children:"Running"}),t.since&&jsx(kt,{at:t.since})]}):a==="waiting"?jsx("span",{children:"Not run yet"}):jsxs(Fragment,{children:[jsx("span",{className:t.exit?"e":"g",children:t.exit?`exit ${t.exit}`:"exit 0"}),t.ms!=null&&jsx("span",{children:ct(t.ms)})]})})]}),a==="waiting"&&jsxs("div",{className:"ct-acts",children:[jsx(H,{kind:"ink",k:"\u21B5",onClick:()=>e("run"),children:"Run it"}),jsx(H,{onClick:()=>e("always"),children:"Always allow"}),jsx(H,{onClick:()=>e("deny"),children:"Skip"})]})]})}function Ta({v:t,alt:a}){return typeof t=="string"?jsx("img",{src:t,alt:a,draggable:false}):jsx(Fragment,{children:t})}var Ea=(t,a)=>typeof t=="string"?{}:{role:"img","aria-label":a};function un({block:t,state:a,act:e}){let[i,c]=useState(t.split!=null?t.split:.5),s=useRef(null);useEffect(()=>{t.split!=null&&c(t.split);},[t.split]);let r=t.before!=null&&t.after!=null,o=m=>{let g=s.current.getBoundingClientRect(),w=x=>c(Math.min(1,Math.max(0,(x.clientX-g.left)/g.width)));w(m);try{m.currentTarget.setPointerCapture(m.pointerId);}catch{}let b=()=>{removeEventListener("pointermove",w),removeEventListener("pointerup",b);};addEventListener("pointermove",w),addEventListener("pointerup",b);},p=m=>{let g=m.shiftKey?.2:.05,w=m.key==="ArrowLeft"||m.key==="ArrowDown"?i-g:m.key==="ArrowRight"||m.key==="ArrowUp"?i+g:m.key==="Home"?0:m.key==="End"?1:m.key==="PageUp"?i+.2:m.key==="PageDown"?i-.2:null;w!=null&&(m.preventDefault(),m.stopPropagation(),c(Math.min(1,Math.max(0,w))));},l=Math.round(i*100);return jsxs(Fragment,{children:[jsxs("div",{className:"ct-win",children:[jsx("div",{className:"ct-win-h",children:jsx("span",{className:"ct-url",children:t.url||"localhost:3000"})}),jsxs("div",{className:"ct-win-b",ref:s,dir:"ltr",style:{aspectRatio:t.ratio||"16 / 10"},children:[jsx("div",{className:"ct-shot",...Ea(r?t.before:t.after??t.before,r?"Before":"Preview"),children:jsx(Ta,{v:r?t.before:t.after??t.before,alt:r?"Before":"Preview"})}),r&&jsx("div",{className:"ct-shot after",style:{clipPath:`inset(0 0 0 ${i*100}%)`},...Ea(t.after,"After"),children:jsx(Ta,{v:t.after,alt:"After"})}),r&&jsx("div",{className:"ct-split",style:{left:i*100+"%"},onPointerDown:o,onKeyDown:p,tabIndex:0,role:"slider","aria-label":"Before and after","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":l,"aria-valuetext":l<=0?"All after":l>=100?"All before":`${l}% before, ${100-l}% after`,children:jsx("i",{children:jsx(z,{i:"drag",s:14})})}),r&&jsx("span",{className:"ct-lab l","aria-hidden":"true",style:{opacity:i>.12?1:0},children:"Before"}),r&&jsx("span",{className:"ct-lab r","aria-hidden":"true",style:{opacity:i<.88?1:0},children:"After"})]})]}),a==="waiting"&&jsxs("div",{className:"ct-acts",children:[jsx(H,{kind:"ink",k:"\u21B5",onClick:()=>e("ship"),children:"Keep the new one"}),jsx(H,{onClick:()=>e("revert"),children:"Go back"})]})]})}function gn({block:t,state:a,act:e}){let i=t.cases||"",c=l=>(i.match(new RegExp(l,"g"))||[]).length,s=t.passed??c("p"),r=t.failed??c("f"),o=t.skipped??c("s"),p=a!=="done"&&a!=="waiting";return jsxs(Fragment,{children:[jsxs("div",{className:"ct-tests",children:[jsxs("div",{className:"ct-big",children:[jsx("b",{children:s.toLocaleString("en")}),jsx("span",{children:p?"passing so far":"passed"}),jsx("span",{className:"ct-dim",children:[r?`${r} failed`:"",o?`${o} skipped`:"",t.ms!=null?ct(t.ms):""].filter(Boolean).join(" \xB7 ")})]}),jsx("div",{className:"ct-strip","aria-hidden":"true",children:Array.from(i,(l,m)=>jsx("i",{className:l},m))}),(t.failures||[]).map((l,m)=>jsxs("div",{className:"ct-fail",children:[jsxs("div",{className:"ct-fail-t",children:[jsx(z,{i:"x",s:12}),jsx("span",{children:l.name}),l.at&&jsx("span",{className:"ct-dim",children:l.at})]}),l.message&&jsx("code",{children:l.message})]},m))]}),a==="waiting"&&r>0&&jsxs("div",{className:"ct-acts",children:[jsxs(H,{kind:"ink",k:"\u21B5",onClick:()=>e("fix"),children:["Fix the ",r===1?"failing test":r+" failing tests"]}),jsx(H,{onClick:()=>e("ignore"),children:"Ship anyway"})]})]})}function mn({block:t,state:a}){let e=t.ms||1,i=t.lanes||[],c=[],s=e>6e5?3e5:e>18e4?6e4:e>6e4?3e4:1e4;for(let r=0;r<=e;r+=s)c.push(r);return jsxs("div",{className:"ct-tl",children:[i.map((r,o)=>jsxs("div",{className:"ct-tl-r",children:[jsxs("span",{className:"ct-tl-a",children:[jsx(q,{type:r.agent.type,s:14}),jsx("span",{children:r.agent.id})]}),jsx("span",{className:"ct-sr",children:r.spans.map(p=>`${p.label||"working"} ${st(p.t0)} to ${st(p.t1)}`).join(", ")}),jsxs("span",{className:"ct-tl-t","aria-hidden":"true",children:[r.spans.map((p,l)=>jsx("i",{className:p.state,"data-tip":p.label,style:ht({left:p.t0/e*100+"%",width:Math.max(.6,(p.t1-p.t0)/e*100)+"%","--h":gt(r.agent.type),"--d":(o*3+l)*60+"ms"})},l)),t.now!=null&&a!=="done"&&jsx("b",{className:"ct-now",style:{left:t.now/e*100+"%"}})]})]},r.agent.id)),jsxs("div",{className:"ct-tl-r ax","aria-hidden":"true",children:[jsx("span",{className:"ct-tl-a"}),jsx("span",{className:"ct-tl-t",children:c.map(r=>jsx("em",{style:{left:r/e*100+"%"},children:st(r)},r))})]})]})}function fn({block:t,state:a,act:e}){let i=a==="done"||t.picked!=null,c=(r,o)=>jsxs("div",{className:T("ct-side",t.picked===o&&"won",t.picked!=null&&t.picked!==o&&"lost"),children:[jsxs("div",{className:"ct-side-h",children:[jsx(q,{type:r.agent.type,s:14}),jsx("b",{children:r.agent.id}),jsx("span",{children:r.title}),t.picked===o&&jsx("span",{className:"ct-sr",children:"(picked)"})]}),r.code&&jsx("pre",{className:"ct-snip",dir:"ltr",tabIndex:0,children:jsx(Rt,{text:r.code,lang:r.lang||"ts"})})]}),s=t.options||[`Use ${t.a.agent.id}'s`,`Use ${t.b.agent.id}'s`];return jsxs(Fragment,{children:[jsxs("div",{className:"ct-vs",children:[c(t.a,"a"),c(t.b,"b")]}),jsx("div",{className:"ct-q",children:t.question}),!i&&jsx("div",{className:"ct-acts",children:s.map((r,o)=>jsx(H,{kind:o?void 0:"ink",k:String(o+1),onClick:()=>e("pick",o===0?"a":o===1?"b":r),children:r},r))})]})}function vn({block:t,state:a,act:e}){let[i,c]=useState(t.picked??null);useEffect(()=>c(t.picked??null),[t.picked]);let s=a==="waiting"&&i==null,r=useId();return jsxs("div",{className:"ct-choice",role:"radiogroup","aria-labelledby":t.question?r:void 0,"aria-label":t.question?void 0:"Pick one",children:[t.question&&jsx("div",{className:"ct-q",id:r,children:t.question}),(t.options||[]).map((o,p)=>jsxs("button",{type:"button",role:"radio","aria-checked":i===o.id,className:T("ct-opt",i!=null&&i!==o.id&&"off"),disabled:!s,onClick:()=>{c(o.id),e("pick",o.id);},children:[jsx("kbd",{"aria-hidden":"true",children:p+1}),jsxs("span",{className:"ct-opt-t",children:[jsx("b",{children:o.label}),o.detail&&jsx("span",{children:o.detail})]}),o.cost&&jsx("span",{className:"ct-dim",children:o.cost}),i===o.id&&jsx(z,{i:"check",s:12})]},o.id))]})}function hn({block:t,state:a,act:e}){let i=t.items||[],c=i.reduce((p,l)=>p+l.cost,0)||t.spent||1,s=t.cap,r=t.spent!=null?t.spent:c,o=!!s&&r/s>=.8;return jsxs(Fragment,{children:[jsxs("div",{className:"ct-cost",children:[jsxs("div",{className:"ct-big",children:[jsx("b",{children:G(r)}),s?jsxs("span",{children:["of ",G(s)]}):null,jsx("span",{className:"ct-dim",children:[t.tokens?`${(t.tokens/1e6).toFixed(1)}M tokens`:"",t.agents?nt(t.agents,"agent"):""].filter(Boolean).join(" \xB7 ")})]}),jsx("div",{className:"ct-track","aria-hidden":"true",children:jsx("div",{className:"ct-bar",style:{width:s?Math.min(100,r/s*100)+"%":"100%"},children:i.map(p=>jsx("i",{style:ht({flex:p.cost,"--h":gt(p.type)})},p.type))})}),jsx("ul",{className:"ct-legend",children:i.map(p=>jsxs("li",{children:[jsx(q,{type:p.type,s:12}),pt(p.type)[0],jsx("span",{className:"ct-dim",children:G(p.cost)})]},p.type))})]}),a==="waiting"&&o&&s&&jsxs("div",{className:"ct-acts",children:[jsxs(H,{kind:"ink",onClick:()=>e("raise",s*2),children:["Raise the cap to ",G(s*2)]}),jsx(H,{onClick:()=>e("stop"),children:"Stop at the cap"})]})]})}function kn({block:t,state:a,act:e}){let i=t.nodes||[],c=t.edges||[],s=720,r=t.h||220,o=60,p=useId().replace(/:/g,""),l=Object.fromEntries(i.map(g=>[g.id,[g.x/100*s,g.y/100*r]])),m=i.find(g=>g.id)?`Diagram: ${c.map(g=>`${i.find(w=>w.id===g.from)?.label||g.from} to ${i.find(w=>w.id===g.to)?.label||g.to}${g.label?` (${g.label})`:""}`).join("; ")}`:"Diagram";return jsxs(Fragment,{children:[jsx("div",{className:"ct-dia",dir:"ltr",children:jsxs("svg",{viewBox:`0 0 ${s} ${r}`,className:T(a!=="done"&&"flow"),role:"img","aria-label":m,children:[jsx("defs",{children:jsx("marker",{id:p,viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:8,markerHeight:8,orient:"auto-start-reverse",children:jsx("path",{d:"M0 0L8 4L0 8z",className:"ct-ah"})})}),c.map((g,w)=>{let[b,x]=l[g.from]||[0,0],[A,C]=l[g.to]||[0,0],I=Math.abs(C-x)>Math.abs(A-b),Y,K,P,D="middle";if(I){let f=C>x?1:-1,u=x+f*18,k=C-f*20;Y=`M${b} ${u}C${b} ${(u+k)/2} ${A} ${(u+k)/2} ${A} ${k}`,K=(b+A)/2+10,P=(x+C)/2+4,D="start";}else {let f=A>b?1:-1,u=b+f*o,k=A-f*(o+2),E=Math.abs(x-C)<4;Y=E?`M${u} ${x}L${k} ${C}`:`M${u} ${x}C${(u+k)/2} ${x} ${(u+k)/2} ${C} ${k} ${C}`,K=(u+k)/2+(E?0:f*8),P=E?x-8:(x+C)/2+4,D=E?"middle":f>0?"start":"end";}return jsxs("g",{children:[jsx("path",{d:Y,className:T("ct-e",g.hot&&"hot"),markerEnd:`url(#${p})`}),g.label&&jsx("text",{x:K,y:P,className:"ct-el",textAnchor:D,children:g.label})]},w)}),i.map(g=>{let[w,b]=l[g.id];return jsxs("g",{className:T("ct-n",g.kind),transform:`translate(${w-o} ${b-18})`,children:[jsx("rect",{width:o*2,height:36,rx:4}),jsx("text",{x:o,y:22,children:g.label})]},g.id)})]})}),a==="waiting"&&jsxs("div",{className:"ct-acts",children:[jsx(H,{kind:"ink",k:"\u21B5",onClick:()=>e("approve"),children:"This is right"}),jsx(H,{onClick:()=>e("changes"),children:"Change it"})]})]})}var Jt={text:nn,thinking:en,plan:rn,swarm:cn,diff:ln,files:on,terminal:dn,preview:un,tests:gn,timeline:mn,conflict:fn,choice:vn,cost:hn,diagram:kn},bn={text:1,thinking:1};function xn(t){switch(t.type){case "plan":return `${nt((t.steps||[]).length,"step")} \xB7 ${nt((t.steps||[]).reduce((a,e)=>a+(e.agents||1),0),"agent")}`;case "swarm":return sn(t);case "diff":case "files":{let a=t.files||[];return jsxs(Fragment,{children:[nt(a.length,"file")," ",jsx(Zt,{add:a.reduce((e,i)=>e+(i.add||0),0),del:a.reduce((e,i)=>e+(i.del||0),0)})]})}case "timeline":return ct(t.ms||0);case "preview":return t.url;default:return null}}var Sa=memo(function({block:a,turn:e}){let i=useContext(Mt),c=a.state||"done",[s,r]=useState(""),[o,p]=useState(!!a.folded),l=useId(),m="ctb"+l.replace(/:/g,""),g=m+"t",w=useCallback((u,k)=>i.act({block:a.id,type:a.type,action:u,value:k}),[i,a.id,a.type]),b=i.blocks&&i.blocks[a.type]||Jt[a.type],x=!!bn[a.type]&&!(i.blocks&&i.blocks[a.type]&&!Jt[a.type]),A=useRef(void 0);useEffect(()=>()=>clearTimeout(A.current),[]);let C=u=>{r(u),clearTimeout(A.current),A.current=setTimeout(()=>r(""),1200);};if(!b)return null;let I=jsxs(Fragment,{children:[jsx("button",{type:"button",className:"ct-ib","data-tip":s==="c"?"Copied":"Copy","aria-label":s==="c"?"Copied":"Copy",onClick:()=>{Ct(_t(a)),C("c");},children:jsx(z,{i:s==="c"?"check":"copy"})}),jsx("button",{type:"button",className:"ct-ib","data-tip":s==="l"?"Link copied":"Copy link","aria-label":s==="l"?"Link copied":"Copy link",onClick:()=>{let u=location.href.split("#")[0]+"#ct-"+a.id;Ct(u);try{history.replaceState(null,"","#ct-"+a.id);}catch{}C("l"),i.onLink&&i.onLink(a.id);},children:jsx(z,{i:s==="l"?"check":"link"})})]}),Y=u=>{let k=u.target;if(u.metaKey||u.ctrlKey||u.altKey||k.closest("input,textarea,[role=slider]"))return;let E=u.currentTarget;if(/^[1-9]$/.test(u.key)){let B=E.querySelectorAll(".ct-acts .ct-b, .ct-opt")[+u.key-1];B&&!B.disabled&&(B.click(),u.preventDefault());}else if(u.key==="Enter"&&k===E){let B=E.querySelector(".ct-b-ink");B&&(B.click(),u.preventDefault());}},K=c==="thinking"&&a.type!=="thinking",P=c==="done"?null:Bt(a,c),D=a.by||(c==="delegating"?a.to:null),f=D?Array.isArray(D)?D:[D]:[];return jsxs("div",{id:"ct-"+a.id,className:T("ct-blk","ct-"+a.type,"is-"+c,x&&"bare"),"data-block":a.id,"data-state":c,role:x?void 0:"group","aria-labelledby":x?void 0:g,tabIndex:c==="waiting"?0:-1,onKeyDown:Y,children:[!x&&jsxs("div",{className:"ct-bh",children:[jsxs("button",{type:"button",className:"ct-bt",onClick:()=>p(!o),"aria-expanded":!o,"aria-controls":m,children:[P&&jsx(dt,{s:c}),jsx("span",{className:"n",id:g,children:a.title||Et[a.type]||a.type.replace(/^x-/,"")}),P?jsxs("span",{className:T("w",c==="waiting"&&"ct-acc"),children:[P,a.since&&c!=="waiting"?jsxs(Fragment,{children:[" ",jsx(kt,{at:a.since})]}):null]}):jsx("span",{className:"w",children:xn(a)}),jsx("span",{className:T("ct-chev",!o&&"open"),children:jsx(z,{i:"chev",s:12})})]}),f.length>0&&jsx("span",{className:"ct-by",children:f.slice(0,4).map((u,k)=>jsxs("span",{className:"ct-byi",style:ht({"--d":k*120+"ms"}),children:[jsx(q,{type:u.type,s:14}),k===0&&jsx("span",{children:f.length>1?`${u.id} +${f.length-1}`:u.id})]},u.id))}),jsx("span",{className:"ct-tools",children:I})]}),x&&jsx("span",{className:"ct-tools float",children:I}),jsx("div",{id:m,className:T("ct-bb",c==="planning"&&"draft",c==="reviewing"&&"scan"),hidden:o,"aria-busy":K||void 0,children:!o&&(K?jsx(an,{type:a.type,id:a.id}):jsx(b,{block:a,state:c,turn:e,act:w}))})]})}),Dt=memo(function({s:a=32,work:e}){return jsx("span",{className:T("ct-cap",e&&"work"),children:jsx(q,{type:"captain",s:a,work:e})})});function Qt({message:t}){return jsxs("div",{className:"ct-you",children:[jsx("div",{className:"ct-you-b",children:jsx(vt,{text:t.text})}),t.note&&jsx("div",{className:"ct-you-n",children:t.note})]})}function ta({message:t,name:a}){let e=t.state||"done",i=e!=="done";return jsxs("div",{className:T("ct-turn",i&&"live"),children:[jsxs("div",{className:"ct-th",children:[jsx(Dt,{s:32,work:i&&e!=="waiting"}),jsx("span",{className:"n",children:t.name||a}),i&&jsxs("span",{className:T("w",e==="waiting"&&"ct-acc"),children:[jsx(dt,{s:e}),ft[e]||e,t.since&&e!=="waiting"?jsx(kt,{at:t.since,fmt:st}):null]})]}),jsx("div",{className:"ct-tb",children:(t.blocks||[]).map(c=>jsx(Sa,{block:c,turn:e},c.id))}),!i&&t.ms!=null&&jsx("div",{className:"ct-ev",children:[`Worked for ${ct(t.ms)}`,t.agents?nt(t.agents,"agent"):"",t.cost!=null?G(t.cost):""].filter(Boolean).join(" \xB7 ")})]})}function aa({message:t}){return jsxs("div",{className:T("ct-ev",t.tone),children:[t.tone==="bad"&&jsx(z,{i:"x",s:12}),t.text]})}var Aa="--captain-accent-ink:color-mix(in srgb,var(--captain-accent) 84%,#000);--captain-accent-tint:color-mix(in srgb,var(--captain-accent) 12%,transparent);--captain-sink:rgba(17,18,20,calc(.018 + .03 * var(--captain-depth)));--captain-sink-shadow:inset 0 1px 2px rgba(17,18,20,calc(.11 * var(--captain-depth))),0 1px 0 rgba(255,255,255,calc(.95 * var(--captain-depth)));",Ma="--captain-accent-ink:color-mix(in srgb,var(--captain-accent) 42%,#fff);--captain-accent-tint:color-mix(in srgb,var(--captain-accent) 24%,transparent);--captain-sink:rgba(0,0,0,calc(.10 + .22 * var(--captain-depth)));--captain-sink-shadow:inset 0 1px 2px rgba(0,0,0,calc(.55 * var(--captain-depth))),0 1px 0 rgba(255,255,255,calc(.07 * var(--captain-depth)));--captain-transcript-code-k:#B4A1FF;--captain-transcript-code-s:#6FD29B;--captain-transcript-code-n:#F0A868;--captain-transcript-code-t:#8EA8FF;--captain-transcript-code-f:#5FCFD8;--captain-transcript-code-p:#DC9AEB;--captain-transcript-add:color-mix(in srgb,var(--captain-success) 13%,transparent);--captain-transcript-del:color-mix(in srgb,var(--captain-danger) 13%,transparent);",na=`
.ct{
--captain-radius-inner:max(3px,calc(var(--captain-radius) - 4px));--captain-radius-chip:max(2px,calc(var(--captain-radius) - 7px));--captain-radius-menu:max(4px,calc(var(--captain-radius) - 1px));--captain-blur:calc(var(--captain-glass) * 24px);${Aa}
--captain-transcript-width:760px;--captain-transcript-gutter:calc(var(--captain-space-6) + var(--captain-space-3));
--captain-transcript-term:#141414;--captain-transcript-term-ink:#D6D6D3;--captain-transcript-term-ink-2:#9D9D9A;--captain-transcript-term-ink-3:#8F8F8B;
--captain-transcript-add:color-mix(in srgb,var(--captain-success) 9%,transparent);--captain-transcript-del:color-mix(in srgb,var(--captain-danger) 8%,transparent);
--captain-transcript-code-k:#6B4BD6;--captain-transcript-code-s:#1A7A43;--captain-transcript-code-n:#A8430A;--captain-transcript-code-t:#2A50E8;--captain-transcript-code-f:#0E6E78;--captain-transcript-code-p:#8A4B9E;
--ct-cell:var(--captain-space-6);
position:relative;height:100%;min-height:0;box-sizing:border-box;background:var(--captain-ground);color:var(--captain-ink);
font:var(--captain-weight) var(--captain-text-md)/1.45 var(--captain-font);letter-spacing:-.006em;-webkit-font-smoothing:antialiased;font-feature-settings:'tnum'}
:is(.dark,[data-theme=dark]) .ct,.ct:is(.dark,[data-theme=dark]){${Ma}}
@media (prefers-color-scheme:dark){[data-theme=system] .ct,.ct[data-theme=system]{${Ma}}}
.ct:is(.light,[data-theme=light]){${Aa}--captain-transcript-code-k:#6B4BD6;--captain-transcript-code-s:#1A7A43;--captain-transcript-code-n:#A8430A;--captain-transcript-code-t:#2A50E8;--captain-transcript-code-f:#0E6E78;--captain-transcript-code-p:#8A4B9E;--captain-transcript-add:color-mix(in srgb,var(--captain-success) 9%,transparent);--captain-transcript-del:color-mix(in srgb,var(--captain-danger) 8%,transparent)}
:where(.ct) *,:where(.ct) *::before,:where(.ct) *::after{box-sizing:border-box}
:where(.ct) :where(button,input){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;outline:none;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}
:where(.ct) :where(p,pre,ul,ol){margin:0;padding:0;list-style:none}
:where(.ct) svg{flex:none;fill:currentColor}
.ct code,.ct pre,.ct kbd{font-family:var(--captain-font-mono);font-size:var(--captain-text-xs);line-height:20px;letter-spacing:0;font-variant-ligatures:none}
.ct kbd{color:var(--captain-ink-3)}
.ct b{font-weight:var(--captain-weight-strong)}
.ct-dim{color:var(--captain-ink-3)}.ct-acc{color:var(--captain-accent-ink)}
.ct-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.ct :focus-visible{outline:none}
.ct-sc{position:absolute;inset:0;overflow-y:auto;overflow-anchor:none;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--captain-rim) transparent}
.ct-in{max-width:var(--captain-transcript-width);margin-inline:auto;padding-inline:var(--captain-space-5)}
.ct-rows{display:flow-root}
.ct-row{padding-block:var(--captain-space-3);contain:layout style}
.ct-empty{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:var(--captain-space-4);color:var(--captain-ink-3)}
.ct-skim{display:flex;flex-direction:column;gap:var(--captain-space-3);padding-top:var(--captain-space-5);overflow:hidden}
.ct-skim i{display:block;height:var(--captain-space-3);border-radius:var(--captain-radius-chip);background:var(--captain-sink);width:60%}.ct-skim i:nth-child(2){width:84%}.ct-skim i:nth-child(3){width:40%}

/* your turn: a sunken well at the end of the line */
.ct-you{display:flex;flex-direction:column;align-items:flex-end;gap:var(--captain-space-1);padding-inline-start:15%}
.ct-you-b{padding:var(--captain-space-2) var(--captain-space-3);border-radius:calc(var(--captain-radius) - 2px);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);max-width:100%;overflow-wrap:anywhere}
.ct-you-n{color:var(--captain-ink-3);font-size:var(--captain-text-xs);line-height:16px}

/* the Captain's turn */
.ct-th{display:flex;align-items:center;gap:var(--captain-space-3);height:var(--captain-space-6);margin-bottom:var(--captain-space-3)}
.ct-th .n{font-weight:var(--captain-weight-strong)}
.ct-th .w{display:inline-flex;align-items:center;gap:var(--captain-space-2);color:var(--captain-ink-2)}
.ct-th .w .ct-num{color:var(--captain-ink-3)}
.ct-cap{display:grid;place-items:center;width:var(--captain-space-6);height:var(--captain-space-6);color:var(--captain-type-captain)}
.ct-tb{display:flex;flex-direction:column;gap:var(--captain-space-4);padding-inline-start:var(--captain-transcript-gutter)}
.ct-mk .p1{opacity:0}
.ct-mk.work .p0{animation:ct-d0 calc(var(--captain-duration-slow) * 1.6) steps(1) infinite}.ct-mk.work .p1{animation:ct-d1 calc(var(--captain-duration-slow) * 1.6) steps(1) infinite}
@keyframes ct-d0{50%{opacity:0}}@keyframes ct-d1{0%{opacity:0}50%{opacity:1}}
.ct-ev{display:flex;align-items:center;justify-content:center;gap:var(--captain-space-2);color:var(--captain-ink-3);font-size:var(--captain-text-xs);line-height:16px;padding-block:var(--captain-space-1)}
.ct-turn .ct-ev{margin-top:var(--captain-space-4);padding-inline-start:var(--captain-transcript-gutter)}
.ct-ev.bad{color:var(--captain-danger)}
.ct-sg[data-s=waiting]{color:var(--captain-accent-ink)}

/* prose */
.ct-prose p+p{margin-top:var(--captain-space-3)}
.ct-prose,.ct-think-t,.ct-you-b{overflow-wrap:anywhere}
.ct :where(.ct-prose,.ct-you-b,.ct-think-t) code{padding:1px var(--captain-space-1);border-radius:var(--captain-radius-chip);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow)}
.ct a{color:var(--captain-ink);text-decoration:underline;text-decoration-color:var(--captain-ink-3);text-underline-offset:3px}
.ct-ref{color:var(--captain-accent-ink)}
.new .ct-nw,.ct-nw{animation:ct-nw calc(var(--captain-duration-slow) * 1.2) var(--captain-ease) both}
@keyframes ct-nw{from{opacity:0;filter:blur(2px)}}
.ct-caret{display:inline-block;width:var(--captain-space-2);height:var(--captain-space-4);margin-inline-start:2px;vertical-align:-3px;background:currentColor;animation:ct-blink calc(var(--captain-duration-slow) * 3) steps(1) infinite}
@keyframes ct-blink{50%{opacity:0}}

/* thinking */
.ct-think-h{display:inline-flex;align-items:center;gap:var(--captain-space-2);height:var(--captain-space-5);color:var(--captain-ink-3);border-radius:var(--captain-radius-chip);transition:color var(--captain-duration-fast)}
button.ct-think-h:hover,button.ct-think-h:focus-visible{color:var(--captain-ink)}
.ct-think.live .ct-think-h{color:var(--captain-ink-2)}
.ct-think.live .ct-think-h .ct-num{color:var(--captain-ink-3)}
.ct-think-t{color:var(--captain-ink-3);margin-top:var(--captain-space-1)}
.ct-think.live .ct-think-t{max-height:60px;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 24px);mask-image:linear-gradient(transparent,#000 24px)}
.ct-think-t.open{padding-inline-start:var(--captain-space-3);box-shadow:inset 1px 0 0 var(--captain-rim-soft)}
.ct-chev{display:inline-grid;transition:transform var(--captain-duration) var(--captain-ease);transform:rotate(-90deg);color:var(--captain-ink-3)}
[dir=rtl] .ct-chev{transform:rotate(90deg)}
.ct-chev.open{transform:none}

/* the block shell */
.ct-blk{position:relative;border-radius:calc(var(--captain-radius) - 2px)}
.new .ct-blk{animation:ct-in var(--captain-duration-slow) var(--captain-ease) both}
@keyframes ct-in{from{opacity:0;transform:translateY(4px)}}
.ct-blk.ct-hit{animation:ct-hit calc(var(--captain-duration-slow) * 5) var(--captain-ease)}
@keyframes ct-hit{0%,30%{box-shadow:0 0 0 4px var(--captain-accent-tint)}}
.ct-bh{display:flex;align-items:center;gap:var(--captain-space-2);height:var(--captain-space-6);margin-bottom:var(--captain-space-2)}
.ct-bt{display:inline-flex;align-items:center;gap:var(--captain-space-2);min-width:0;height:var(--captain-space-6);margin-inline-start:calc(var(--captain-space-2) * -1);padding-inline:var(--captain-space-2);border-radius:var(--captain-radius-chip);transition:background var(--captain-duration-fast)}
.ct-bt:hover,.ct-bt:focus-visible{background:var(--captain-hover)}
.ct-bt .n{font-weight:var(--captain-weight-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ct-bt .w{color:var(--captain-ink-3);white-space:nowrap}
.ct-bt .ct-chev{opacity:0;transition:opacity var(--captain-duration-fast),transform var(--captain-duration)}
.ct-bt:hover .ct-chev,.ct-bt:focus-visible .ct-chev,.ct-bt[aria-expanded=false] .ct-chev{opacity:1}
.ct-by{display:inline-flex;align-items:center;gap:var(--captain-space-1);color:var(--captain-ink-2);font-size:var(--captain-text-xs)}
.ct-byi{display:inline-flex;align-items:center;gap:var(--captain-space-2);animation:ct-pop calc(var(--captain-duration-slow) * 1.3) var(--d) var(--captain-ease-spring) both}
.ct-byi+.ct-byi{margin-inline-start:-6px}
@keyframes ct-pop{from{opacity:0;transform:translateX(-12px) scale(.6)}}
.ct-tools{display:inline-flex;margin-inline-start:auto;opacity:0;transition:opacity var(--captain-duration-fast)}
.ct-blk:hover .ct-tools,.ct-blk:focus-within .ct-tools{opacity:1}
.ct-tools.float{position:absolute;inset-inline-end:0;top:-4px;margin:0}
.ct-ib{position:relative;display:grid;place-items:center;width:var(--captain-control);height:var(--captain-control);border-radius:var(--captain-radius-chip);color:var(--captain-ink-3);transition:background var(--captain-duration-fast),color var(--captain-duration-fast),transform var(--captain-duration-fast)}
.ct-ib:hover,.ct-ib:focus-visible{background:var(--captain-hover);color:var(--captain-ink)}
.ct-ib:active,.ct-b:active{transform:scale(.96)}
.ct-bb{position:relative}
.ct-bb.draft>*{animation:ct-write calc(var(--captain-duration-slow) * 4.4) var(--captain-ease) both}
@keyframes ct-write{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.ct-bb.scan::after{content:'';position:absolute;inset-inline:0;top:0;height:48px;pointer-events:none;background:linear-gradient(transparent,var(--captain-accent-tint),transparent);animation:ct-scan calc(var(--captain-duration-slow) * 7.5) cubic-bezier(.45,0,.55,1) infinite}
@keyframes ct-scan{from{transform:translateY(-48px)}to{transform:translateY(360px)}}

/* actions */
.ct-acts{display:flex;flex-wrap:wrap;align-items:center;gap:var(--captain-space-2);margin-top:var(--captain-space-3)}
.ct-b{display:inline-flex;align-items:center;gap:var(--captain-space-2);height:var(--captain-control);padding-inline:var(--captain-space-3);border-radius:var(--captain-radius-chip);color:var(--captain-ink);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);white-space:nowrap;transition:transform var(--captain-duration-fast),filter var(--captain-duration-fast),background var(--captain-duration-fast)}
.ct-b:hover,.ct-b:focus-visible{background:var(--captain-press)}
.ct-b-ink{background:var(--captain-primary);color:var(--captain-primary-ink);box-shadow:inset 0 1px 0 var(--captain-highlight),var(--captain-raise)}
.ct-b-ink:hover,.ct-b-ink:focus-visible{background:var(--captain-primary);filter:brightness(1.25)}
.ct-b-ink kbd{color:inherit;opacity:.7}
.ct-b:disabled{opacity:.4;cursor:default}
@media (pointer:coarse){.ct-b,.ct-ib{height:var(--captain-control-touch);min-width:var(--captain-control-touch)}}

/* ghost */
.ct-gh{display:flex;flex-direction:column;gap:var(--captain-space-2);padding-block:var(--captain-space-1)}
.ct-gh i,.ct-gh b{display:block;border-radius:var(--captain-radius-chip);background:linear-gradient(90deg,var(--captain-sink) 30%,var(--captain-hover) 50%,var(--captain-sink) 70%) 0 0/300% 100%;animation:ct-sh calc(var(--captain-duration-slow) * 5) linear infinite}
@keyframes ct-sh{from{background-position:100% 0}to{background-position:-200% 0}}
.ct-gl{height:var(--captain-space-3)}.ct-gl.gh{height:var(--captain-space-4)}.ct-gl.gbig{height:var(--captain-space-5)}.ct-gl.gbar{height:var(--captain-space-2)}
.ct-gcells{display:flex;gap:var(--captain-space-1)}.ct-gcells i{width:var(--ct-cell);height:var(--ct-cell)}
.ct-gcode{display:flex;flex-direction:column;gap:var(--captain-space-2);padding:var(--captain-space-3);border-radius:var(--captain-radius-inner);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow)}.ct-gcode i{height:var(--captain-space-2)}
.ct-gbars{display:flex;flex-direction:column;gap:var(--captain-space-3)}.ct-gbars i{height:var(--captain-space-2)}
.ct-gwin{display:grid;grid-template-columns:1fr 1fr;gap:var(--captain-space-3);padding:var(--captain-space-3);border-radius:var(--captain-radius-inner);box-shadow:var(--captain-raise);background:var(--captain-surface);aspect-ratio:16/8}.ct-gwin i{grid-column:1/-1;height:var(--captain-space-4)}
.ct-gtwo{display:grid;grid-template-columns:1fr 1fr;gap:var(--captain-space-3)}
.ct-gnodes{display:flex;justify-content:space-around;align-items:center;height:160px}.ct-gnodes i{width:112px;height:36px}.ct-gnodes i:nth-child(2n){margin-top:64px}

/* plan */
.ct-plan{border-radius:calc(var(--captain-radius) - 2px);background:var(--captain-surface);box-shadow:var(--captain-raise);padding:var(--captain-space-1)}
.ct-step{position:relative;display:flex;align-items:center;gap:var(--captain-space-2);min-height:40px;padding:var(--captain-space-1) var(--captain-space-2);border-radius:var(--captain-radius-chip);background:var(--captain-surface);transition:transform var(--captain-duration) var(--captain-ease),box-shadow var(--captain-duration),background var(--captain-duration-fast)}
.new .ct-step{animation:ct-in var(--captain-duration-slow) var(--d) var(--captain-ease) both}
.ct-step.lift{z-index:2;transition:none;box-shadow:var(--captain-shadow-menu);cursor:grabbing}
.ct-plan.live .ct-step:hover,.ct-plan.live .ct-step:focus-within{background:var(--captain-hover)}
.ct-grip{display:grid;place-items:center;width:var(--captain-space-5);height:var(--captain-space-6);color:var(--captain-ink-3);cursor:grab;touch-action:none;border-radius:var(--captain-radius-chip)}
.ct-grip:hover,.ct-grip:focus-visible{color:var(--captain-ink);background:var(--captain-hover)}
.ct-tick{display:grid;place-items:center;width:var(--captain-space-5);height:var(--captain-space-6);color:var(--captain-success)}
.ct-tick i{width:var(--captain-space-2);height:var(--captain-space-2);border-radius:2px;box-shadow:inset 0 0 0 1.5px var(--captain-ink-3)}
.ct-step-t{flex:1;min-width:0;padding-block:var(--captain-space-1);border-radius:var(--captain-radius-chip)}
.ct-plan.live .ct-step-t{cursor:text}
.ct-step-in{flex:1;min-width:0;height:var(--captain-space-6);margin-inline:calc(var(--captain-space-2) * -1);padding-inline:var(--captain-space-2);border-radius:var(--captain-radius-chip);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow),inset 0 0 0 1px var(--captain-rim-strong);cursor:text}
.ct-step-a{display:inline-flex;align-items:center;gap:var(--captain-space-1);color:var(--captain-ink-3);font-size:var(--captain-text-xs)}
.ct-x{min-width:20px}
.ct-step-rm{display:grid;place-items:center;width:var(--captain-space-5);height:var(--captain-space-5);border-radius:var(--captain-radius-chip);color:var(--captain-ink-3);opacity:0;transition:opacity var(--captain-duration-fast)}
.ct-step:hover .ct-step-rm,.ct-step:focus-within .ct-step-rm{opacity:1}.ct-step-rm:hover,.ct-step-rm:focus-visible{color:var(--captain-danger);background:var(--captain-hover)}
.ct-plan .ct-acts{margin:var(--captain-space-1);padding-top:var(--captain-space-2);box-shadow:0 -1px 0 var(--captain-rim-soft)}
.is-delegating .ct-step-a .ct-mk{animation:ct-pop calc(var(--captain-duration-slow) * 1.3) calc(var(--d) + 200ms) var(--captain-ease-spring) both}
.is-reviewing .ct-tick i{box-shadow:none;background:var(--captain-success)}

/* swarm: empty wells fill with colour while agents work, and turn solid when they finish */
.ct-swarm{display:flex;flex-direction:column;gap:var(--captain-space-1)}
.ct-lane{display:flex;flex-wrap:wrap;align-items:center;column-gap:var(--captain-space-4);min-height:40px}
.ct-lane-t{flex:1;min-width:160px;color:var(--captain-ink-2)}
.ct-cells{flex:none;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--captain-space-1);max-width:62%}
.ct-cell{--h:var(--captain-ink-3);position:relative;display:grid;place-items:center;width:var(--ct-cell);height:var(--ct-cell);border-radius:calc(var(--captain-radius-chip) + 1px);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);color:var(--captain-ink-3);transition:background var(--captain-duration-slow),color var(--captain-duration-slow),transform var(--captain-duration-fast),box-shadow var(--captain-duration-slow)}
.ct-cell:hover,.ct-cell:focus-visible{transform:translateY(-1px)}
.ct-cell.queued .ct-mk{opacity:.4}
.ct-cell.working{background:color-mix(in oklab,var(--h) 16%,var(--captain-surface));box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--h) 45%,transparent);color:var(--h)}
.ct-cell.done{background:var(--captain-primary);box-shadow:inset 0 1px 0 var(--captain-highlight),var(--captain-raise);color:var(--captain-primary-ink)}
.ct-cell.needs{background:var(--captain-accent);box-shadow:0 0 0 3px var(--captain-accent-tint);color:#fff}
.ct-cell.failed{box-shadow:inset 0 0 0 1.5px var(--captain-danger);color:var(--captain-danger);background:color-mix(in srgb,var(--captain-danger) 9%,transparent)}
.ct-cell[aria-pressed=true]{box-shadow:0 0 0 1.5px var(--captain-ground),0 0 0 3px var(--captain-ink)}
.fan .ct-cell{animation:ct-fan calc(var(--captain-duration-slow) * 1.6) var(--d) var(--captain-ease-spring) both}
@keyframes ct-fan{from{opacity:0;transform:translateX(-32px) scale(.4)}}
.ct-swarm.big .ct-cell{--ct-cell:var(--captain-space-2);border-radius:2px}
.ct-agent-line{flex-basis:100%;display:flex;align-items:center;gap:var(--captain-space-2);padding:var(--captain-space-1) 0 var(--captain-space-2);color:var(--captain-ink-2)}
.ct-agent-line b{color:var(--captain-ink)}
.ct-ask{margin-top:var(--captain-space-2);padding:var(--captain-space-3);border-radius:var(--captain-radius-inner);background:color-mix(in oklab,var(--captain-accent) 7%,var(--captain-surface));box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--captain-accent) 28%,transparent)}
.ct-ask-q{display:flex;align-items:center;gap:var(--captain-space-2);flex-wrap:wrap}

/* tree and code */
.ct-well{border-radius:var(--captain-radius-inner);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);padding:var(--captain-space-1)}
.ct-tree{display:flex;flex-direction:column;padding-block:var(--captain-space-1)}
.ct-plan-l{display:flex;flex-direction:column}
.ct-tr{display:flex;align-items:center;gap:var(--captain-space-2);width:100%;height:28px;padding-inline-end:var(--captain-space-2);border-radius:var(--captain-radius-chip);color:var(--captain-ink-2);font-size:var(--captain-text-xs);white-space:nowrap}
.ct-tr.dir{color:var(--captain-ink-3)}
button.ct-tr:hover,button.ct-tr:focus-visible{background:var(--captain-hover);color:var(--captain-ink)}
.ct-tr[aria-current=true]{background:var(--captain-surface);box-shadow:var(--captain-raise);color:var(--captain-ink)}
.ct-tr .n{overflow:hidden;text-overflow:ellipsis}
.ct-pm{display:inline-flex;gap:var(--captain-space-2);margin-inline-start:auto;font-size:var(--captain-text-xs)}
.ct-pm i{font-style:normal}.ct-pm .a{color:var(--captain-success)}.ct-pm .d{color:var(--captain-danger)}
.ct-bt .ct-pm{margin-inline-start:0}
.ct-diff{display:grid;gap:var(--captain-space-2)}
.ct-diff.two{grid-template-columns:minmax(160px,30%) 1fr;align-items:start}
.ct-diff .ct-tree{position:sticky;top:var(--captain-space-2)}
.ct-code{min-width:0;border-radius:var(--captain-radius-inner);background:var(--captain-surface);box-shadow:var(--captain-raise);overflow:hidden}
.ct-code-h{display:flex;align-items:center;gap:var(--captain-space-2);height:36px;padding-inline:var(--captain-space-3);color:var(--captain-ink-2);font-size:var(--captain-text-xs);box-shadow:inset 0 -1px 0 var(--captain-rim-soft)}
.ct-code-b{padding-block:var(--captain-space-1);overflow-x:auto}
.ct-ln{display:grid;grid-template-columns:36px 36px 16px 1fr;min-height:20px}
.ct-ln .o,.ct-ln .sg{color:var(--captain-ink-3);font-family:var(--captain-font-mono);font-size:var(--captain-text-xs);line-height:20px;user-select:none}
.ct-ln .o{padding-inline-end:var(--captain-space-2);text-align:end}
.ct-ln code{white-space:pre;padding-inline-end:var(--captain-space-4)}
.ct-ln:is(.add,.del) .o{color:var(--captain-ink-2)}
.ct-ln.add{background:var(--captain-transcript-add)}.ct-ln.add .sg{color:var(--captain-success)}
.ct-ln.del{background:var(--captain-transcript-del)}.ct-ln.del .sg{color:var(--captain-danger)}
.ct-skip{display:flex;align-items:center;gap:var(--captain-space-2);height:28px;padding-inline-start:44px;color:var(--captain-ink-3);font-size:var(--captain-text-xs);background:var(--captain-sink)}
.ct-more{display:block;width:100%;height:var(--captain-space-6);color:var(--captain-ink-2);font-size:var(--captain-text-xs);text-align:center;box-shadow:inset 0 1px 0 var(--captain-rim-soft);transition:background var(--captain-duration-fast)}
.ct-more:hover,.ct-more:focus-visible{background:var(--captain-hover);color:var(--captain-ink)}
.ct-note{display:flex;align-items:center;gap:var(--captain-space-2);margin:var(--captain-space-1) var(--captain-space-3) var(--captain-space-1) 88px;padding:var(--captain-space-2) var(--captain-space-3);border-radius:var(--captain-radius-inner);background:var(--captain-surface);box-shadow:var(--captain-shadow-menu);font-family:var(--captain-font);font-size:var(--captain-text-xs);line-height:16px;color:var(--captain-ink-2);animation:ct-pop calc(var(--captain-duration-slow) * 1.3) var(--captain-duration-slow) var(--captain-ease-spring) both}
.ct-note b{color:var(--captain-ink);white-space:nowrap}
.kc{color:var(--captain-ink-3)}.ks{color:var(--captain-transcript-code-s)}.kk{color:var(--captain-transcript-code-k)}.kn{color:var(--captain-transcript-code-n)}.kt{color:var(--captain-transcript-code-t)}.kf{color:var(--captain-transcript-code-f)}.kp{color:var(--captain-transcript-code-p)}

/* terminal: the one dark slab, in both themes */
.ct-term{border-radius:var(--captain-radius-inner);background:var(--captain-transcript-term);color:var(--captain-transcript-term-ink);box-shadow:var(--captain-shadow);overflow:hidden}
.ct-term-c{display:flex;gap:var(--captain-space-2);padding:var(--captain-space-3) var(--captain-space-4) var(--captain-space-1);color:#EDEDEB}
.ct-term-c code{white-space:pre-wrap;overflow-wrap:anywhere}
.ct-pr{font-family:var(--captain-font-mono);font-size:var(--captain-text-xs);line-height:20px;color:var(--captain-transcript-term-ink-3)}
.ct-term .kk{color:#B9A6FF}.ct-term .ks{color:#7FD4A6}.ct-term .kn{color:#F0A868}.ct-term .kc{color:var(--captain-transcript-term-ink-3)}.ct-term .kf{color:#7FD0D6}.ct-term .kt{color:#94AEFF}.ct-term .kp{color:#D9A6E8}
.ct-term-o{padding:0 var(--captain-space-4) var(--captain-space-2) var(--captain-space-6);color:var(--captain-transcript-term-ink-2);white-space:pre-wrap;overflow-wrap:anywhere}
.ct-term-o>span{display:block}
.ct-term-o .g{color:#7FD4A6}.ct-term-o .e{color:#FF8A78}
.ct-term-more{display:block;margin:0 0 var(--captain-space-1) var(--captain-space-6);color:var(--captain-transcript-term-ink-3);font-size:var(--captain-text-xs);height:var(--captain-space-5);border-radius:var(--captain-radius-chip);padding-inline:var(--captain-space-1)}
.ct-term-more:hover,.ct-term-more:focus-visible{color:#EDEDEB;background:rgba(255,255,255,.08)}
.ct-term-f{display:flex;gap:var(--captain-space-3);padding:var(--captain-space-2) var(--captain-space-4);color:var(--captain-transcript-term-ink-3);font-size:var(--captain-text-xs);line-height:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}
.ct-term-f .g{color:#7FD4A6}.ct-term-f .e{color:#FF8A78}
.ct-term .ct-caret{background:#EDEDEB;height:14px;vertical-align:-2px}

/* preview */
.ct-win{border-radius:calc(var(--captain-radius) - 2px);background:var(--captain-surface);box-shadow:var(--captain-raise);overflow:hidden}
.ct-win-h{display:flex;align-items:center;justify-content:center;height:36px;box-shadow:inset 0 -1px 0 var(--captain-rim-soft)}
.ct-url{padding-inline:var(--captain-space-3);height:var(--captain-space-5);line-height:24px;border-radius:var(--captain-radius-chip);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);color:var(--captain-ink-2);font-size:var(--captain-text-xs);max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ct-win-b{position:relative;overflow:hidden;user-select:none;container-type:inline-size}
.ct-shot{position:absolute;inset:0}
.ct-shot>*{width:100%;height:100%}
.ct-shot img{display:block;object-fit:cover}
.ct-split{position:absolute;top:0;bottom:0;width:0;cursor:ew-resize;touch-action:none;z-index:2}
.ct-split::before{content:'';position:absolute;top:0;bottom:0;left:-.75px;width:1.5px;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.25)}
.ct-split::after{content:'';position:absolute;top:0;bottom:0;left:-16px;width:32px}
.ct-split i{position:absolute;top:50%;left:-20px;display:grid;place-items:center;width:40px;height:40px;margin-top:-20px;border-radius:20px;background:#fff;color:#171717;box-shadow:0 0 0 .5px rgba(0,0,0,.15),0 8px 24px -6px rgba(0,0,0,.35);transition:transform var(--captain-duration-fast);z-index:1}
.ct-split:hover i,.ct-split:active i,.ct-split:focus-visible i{transform:scale(1.08)}
.ct-lab{position:absolute;bottom:var(--captain-space-3);padding-inline:var(--captain-space-2);height:var(--captain-space-5);line-height:24px;border-radius:var(--captain-radius-chip);background:rgba(20,20,20,.78);color:#fff;font-size:var(--captain-text-xs);transition:opacity var(--captain-duration);pointer-events:none}
.ct-lab.l{left:var(--captain-space-3)}.ct-lab.r{right:var(--captain-space-3)}

/* tests */
.ct-big{display:flex;align-items:baseline;gap:var(--captain-space-2);flex-wrap:wrap}
.ct-big b{font-size:var(--captain-text-xl);line-height:24px;letter-spacing:-.02em}
.ct-big span{color:var(--captain-ink-2)}
.ct-tests{display:flex;flex-direction:column;gap:var(--captain-space-3)}
.ct-strip{display:flex;flex-wrap:wrap;gap:2px}
.ct-strip i{width:var(--captain-space-2);height:var(--captain-space-2);border-radius:2px;background:var(--captain-success);transition:background var(--captain-duration)}
.ct-strip i.f{background:var(--captain-danger)}.ct-strip i.s{background:var(--captain-ink-3);opacity:.5}.ct-strip i.r{background:var(--captain-sink);box-shadow:var(--captain-sink-shadow)}
.ct-fail{padding:var(--captain-space-2) var(--captain-space-3);border-radius:var(--captain-radius-inner);background:color-mix(in srgb,var(--captain-danger) 8%,transparent)}
.ct-fail-t{display:flex;align-items:center;gap:var(--captain-space-2);color:var(--captain-danger)}
.ct-fail-t span:first-of-type{color:var(--captain-ink)}
.ct-fail-t .ct-dim{margin-inline-start:auto;font-size:var(--captain-text-xs)}
.ct-fail code{display:block;margin-top:var(--captain-space-1);padding-inline-start:20px;color:var(--captain-ink-2);white-space:pre-wrap}

/* timeline */
.ct-tl{display:flex;flex-direction:column;gap:var(--captain-space-1);padding:var(--captain-space-3) var(--captain-space-4);border-radius:var(--captain-radius-inner);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow)}
.ct-tl-r{display:grid;grid-template-columns:120px 1fr;align-items:center;gap:var(--captain-space-3);height:28px}
.ct-tl-a{display:inline-flex;align-items:center;gap:var(--captain-space-2);color:var(--captain-ink-2);font-size:var(--captain-text-xs);white-space:nowrap;overflow:hidden}
.ct-tl-t{position:relative;display:block;height:100%;direction:ltr}
.ct .ct-tl-t i{position:absolute;top:var(--captain-space-2);height:var(--captain-space-3);border-radius:3px;background:var(--h);transform-origin:left}
.ct .ct-tl-t i.failed{background:var(--captain-danger)}.ct .ct-tl-t i.waiting{background:var(--captain-accent)}.ct .ct-tl-t i.idle{opacity:.25}
.new .ct-tl-t i{animation:ct-grow calc(var(--captain-duration-slow) * 2) var(--d) var(--captain-ease) both}
@keyframes ct-grow{from{transform:scaleX(0)}}
.ct-tl-r.ax{height:20px}
.ct-tl-t em{position:absolute;top:2px;transform:translateX(-50%);font-style:normal;font-size:var(--captain-text-xs);line-height:16px;color:var(--captain-ink-2)}
.ct-tl-t em:first-child{transform:none}
.ct-now{position:absolute;top:0;bottom:0;width:1.5px;margin-left:-.75px;background:var(--captain-ink)}

/* conflict */
.ct-vs{display:grid;grid-template-columns:1fr 1fr;gap:var(--captain-space-2)}
.ct-side{min-width:0;padding:var(--captain-space-3);border-radius:var(--captain-radius-inner);background:var(--captain-surface);box-shadow:var(--captain-raise);transition:background var(--captain-duration),box-shadow var(--captain-duration)}
.ct-side.won{box-shadow:0 0 0 1.5px var(--captain-ink),var(--captain-raise)}
.ct-side.lost{background:transparent;box-shadow:inset 0 0 0 1px var(--captain-rim)}.ct-side.lost .ct-mk{filter:grayscale(1)}
.ct-side-h{display:flex;align-items:center;gap:var(--captain-space-2);flex-wrap:wrap;margin-bottom:var(--captain-space-2)}
.ct-side-h span{color:var(--captain-ink-2)}
.ct-snip{padding:var(--captain-space-2) var(--captain-space-3);border-radius:var(--captain-radius-chip);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);white-space:pre;overflow-x:auto}
.ct-q{margin-top:var(--captain-space-3)}
.ct-choice .ct-q{margin:0 0 var(--captain-space-2)}

/* choice */
.ct-choice{display:flex;flex-direction:column;gap:var(--captain-space-1)}
.ct-opt{display:flex;align-items:center;gap:var(--captain-space-3);min-height:44px;padding:var(--captain-space-2) var(--captain-space-3);border-radius:var(--captain-radius-inner);background:var(--captain-surface);box-shadow:var(--captain-raise);transition:transform var(--captain-duration-fast),opacity var(--captain-duration),box-shadow var(--captain-duration)}
.ct-opt:not(:disabled):hover,.ct-opt:not(:disabled):focus-visible{transform:translateY(-1px);background:color-mix(in srgb,var(--captain-hover) 100%,var(--captain-surface))}
.ct-opt kbd{display:grid;place-items:center;width:20px;height:20px;border-radius:var(--captain-radius-chip);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow)}
.ct-opt-t{flex:1;min-width:0;display:flex;gap:var(--captain-space-2);flex-wrap:wrap}
.ct-opt-t span{color:var(--captain-ink-2)}
.ct-opt[aria-checked=true]{box-shadow:0 0 0 1.5px var(--captain-ink),var(--captain-raise)}.ct-opt.off{opacity:.4}
.ct-opt:disabled{cursor:default}

/* cost */
.ct-cost{display:flex;flex-direction:column;gap:var(--captain-space-3)}
.ct-track{height:var(--captain-space-2);border-radius:var(--captain-radius-chip);background:var(--captain-sink);box-shadow:var(--captain-sink-shadow);overflow:hidden}
.ct-bar{display:flex;gap:2px;height:100%}
.ct-bar i{height:100%;background:var(--h);transform-origin:left}
.new .ct-bar i{animation:ct-grow calc(var(--captain-duration-slow) * 2.2) var(--captain-ease) both}
.ct-legend{display:flex;flex-wrap:wrap;gap:var(--captain-space-1) var(--captain-space-4);color:var(--captain-ink-2);font-size:var(--captain-text-xs)}
.ct-legend>li{display:inline-flex;align-items:center;gap:var(--captain-space-1)}
.ct-legend .ct-dim{margin-inline-start:var(--captain-space-1)}

/* diagram */
.ct-dia{border-radius:calc(var(--captain-radius) - 2px);background:var(--captain-surface);box-shadow:var(--captain-raise);padding:var(--captain-space-2)}
.ct-dia svg{display:block;width:100%;height:auto;overflow:visible}
.ct-n rect{fill:var(--captain-ground);stroke:var(--captain-rim);stroke-width:1}
.ct-n text{fill:var(--captain-ink);font-size:13px;text-anchor:middle;font-weight:var(--captain-weight-strong)}
.ct-n.new rect{fill:color-mix(in oklab,var(--captain-success) 10%,var(--captain-surface));stroke:color-mix(in oklab,var(--captain-success) 50%,transparent)}
.ct-n.you rect{fill:var(--captain-primary)}.ct-n.you text{fill:var(--captain-primary-ink)}
.ct-e{fill:none;stroke:var(--captain-ink-3);stroke-width:1.5}
.ct-e.hot{stroke:var(--captain-ink)}
.flow .ct-e.hot{stroke-dasharray:4 6;animation:ct-flow calc(var(--captain-duration-slow) * 3) linear infinite}
@keyframes ct-flow{to{stroke-dashoffset:-20}}
.ct-ah{fill:var(--captain-ink-3)}
.ct-el{fill:var(--captain-ink-3);font-size:12px}

/* floating chips */
.ct-float{position:absolute;inset-inline:0;bottom:var(--captain-space-4);display:flex;justify-content:center;gap:var(--captain-space-2);pointer-events:none}
.ct-chip{pointer-events:auto;display:inline-flex;align-items:center;gap:var(--captain-space-2);height:var(--captain-control);padding-inline:var(--captain-space-3);border-radius:var(--captain-radius-inner);background:var(--captain-surface);box-shadow:var(--captain-shadow-menu);color:var(--captain-ink);font-size:var(--captain-text-xs);animation:ct-in var(--captain-duration) var(--captain-ease) both;transition:transform var(--captain-duration-fast)}
.ct-chip:hover,.ct-chip:focus-visible{transform:translateY(-1px);background:color-mix(in srgb,var(--captain-hover) 100%,var(--captain-surface))}.ct-chip:active{transform:scale(.97)}
.ct-chip.acc{color:var(--captain-accent-ink)}

/* tooltips */
:where(.ct [data-tip]){position:relative}
.ct [data-tip]:hover::after,.ct [data-tip]:focus-visible::after{content:attr(data-tip);position:absolute;z-index:var(--captain-z-menu);left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);pointer-events:none;white-space:nowrap;padding:var(--captain-space-1) var(--captain-space-2);border-radius:var(--captain-radius-chip);background:var(--captain-primary);color:var(--captain-primary-ink);font:400 12px/16px var(--captain-font);letter-spacing:0;animation:ct-tip var(--captain-duration-fast) var(--captain-duration-slow) both}
@keyframes ct-tip{from{opacity:0}}

@media (max-width:560px){
  .ct-in{padding-inline:var(--captain-space-4)}
  .ct-tb,.ct-turn .ct-ev{padding-inline-start:0}
  .ct-diff.two{grid-template-columns:1fr}.ct-diff .ct-tree{position:static}
  .ct-vs{grid-template-columns:1fr}
  .ct-cells{max-width:none;justify-content:flex-start}
  .ct-tl-r{grid-template-columns:88px 1fr}
  .ct-tools{opacity:1}
}
@media (prefers-reduced-motion:reduce){.ct *,.ct *::before,.ct *::after{animation-iteration-count:1!important;scroll-behavior:auto!important}}
`;var ea=`/* Captain tokens 1.0, MIT. One set of CSS variables for the composer, the Captain sidebar and the transcript.
   The spec is TOKENS.md. Light is the default; dark applies under .dark or [data-theme="dark"] on any ancestor,
   and [data-theme="system"] follows the OS. Every selector is wrapped in :where(), so any app rule overrides it. */

@property --captain-glass { syntax: "<number>"; inherits: true; initial-value: .6; }
@property --captain-depth { syntax: "<number>"; inherits: true; initial-value: .6; }

:where(:root, .light, [data-theme="light"]) {
  /* colour: grounds and ink */
  --captain-ground: #F6F7F9;
  --captain-surface: #FFFFFF;
  --captain-band: #F3F4F6;
  --captain-ink: #111214;
  --captain-ink-2: #4F535B;
  --captain-ink-3: #696E77;
  --captain-rim: rgba(17, 18, 20, .10);
  --captain-rim-strong: rgba(17, 18, 20, .18);
  --captain-rim-soft: rgba(17, 18, 20, .06);
  --captain-hover: rgba(17, 18, 20, .05);
  --captain-press: rgba(17, 18, 20, .085);
  --captain-scrim: rgba(17, 18, 20, .32);

  /* colour: actions and state */
  --captain-accent: #2E5BFF;
  --captain-accent-ink: color-mix(in srgb, var(--captain-accent) 84%, #000);
  --captain-accent-tint: color-mix(in srgb, var(--captain-accent) 12%, transparent);
  --captain-primary: #111214;
  --captain-primary-ink: #FFFFFF;
  --captain-danger: #C4321F;
  --captain-success: #1A7A43;
  --captain-warning: #985800;

  /* colour: agent types (marks, lanes, cells) */
  --captain-type-captain: #111214;
  --captain-type-build: #0E7C86;
  --captain-type-design: #C2410C;
  --captain-type-tests: #1E8A4C;
  --captain-type-review: #2E5BFF;
  --captain-type-research: #6B4BD6;
  --captain-type-security: #A63A9C;
  --captain-type-docs: #8A6A12;
  --captain-type-ship: #C98A0B;

  /* material: glass and depth are 0..1 dials; the rest derive from them */
  --captain-glass: .6;
  --captain-depth: .6;
  --captain-sink: rgba(17, 18, 20, calc(.018 + .03 * var(--captain-depth)));
  --captain-sink-shadow: inset 0 1px 2px rgba(17, 18, 20, calc(.11 * var(--captain-depth))), 0 1px 0 rgba(255, 255, 255, calc(.95 * var(--captain-depth)));
  --captain-raise: 0 1px 2px rgba(17, 18, 20, .08), 0 0 0 1px rgba(17, 18, 20, .06);
  --captain-highlight: rgba(255, 255, 255, .95);
  --captain-shadow: 0 1px 1.5px rgba(17, 18, 20, .07), 0 16px 36px rgba(17, 18, 20, .11);
  --captain-shadow-menu: 0 1px 2px rgba(17, 18, 20, .07), 0 14px 36px rgba(17, 18, 20, .14);
  --captain-blur: calc(var(--captain-glass) * 24px);

  color-scheme: light;
}

:where(.dark, [data-theme="dark"]) {
  --captain-ground: #0E0F11;
  --captain-surface: #24252B;
  --captain-band: #1B1C20;
  --captain-ink: #ECEDEF;
  --captain-ink-2: #B0B4BC;
  --captain-ink-3: #989CA5;
  --captain-rim: rgba(255, 255, 255, .13);
  --captain-rim-strong: rgba(255, 255, 255, .2);
  --captain-rim-soft: rgba(255, 255, 255, .055);
  --captain-hover: rgba(255, 255, 255, .06);
  --captain-press: rgba(255, 255, 255, .10);
  --captain-scrim: rgba(0, 0, 0, .55);
  --captain-accent-ink: color-mix(in srgb, var(--captain-accent) 42%, #fff);
  --captain-accent-tint: color-mix(in srgb, var(--captain-accent) 24%, transparent);
  --captain-primary: #ECEDEF;
  --captain-primary-ink: #111214;
  --captain-danger: #FF8A75;
  --captain-success: #3DBB6E;
  --captain-warning: #E0A040;
  --captain-type-captain: #ECEDEF;
  --captain-sink: rgba(0, 0, 0, calc(.10 + .22 * var(--captain-depth)));
  --captain-sink-shadow: inset 0 1px 2px rgba(0, 0, 0, calc(.55 * var(--captain-depth))), 0 1px 0 rgba(255, 255, 255, calc(.07 * var(--captain-depth)));
  --captain-raise: 0 1px 2px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .06), 0 0 0 1px rgba(255, 255, 255, .06);
  --captain-highlight: rgba(255, 255, 255, .16);
  --captain-shadow: 0 1px 1px rgba(0, 0, 0, .45), 0 14px 34px rgba(0, 0, 0, .5);
  --captain-shadow-menu: 0 1px 2px rgba(0, 0, 0, .45), 0 16px 40px rgba(0, 0, 0, .55);
  color-scheme: dark;
}

@media (prefers-color-scheme: dark) {
  :where([data-theme="system"]) {
    --captain-ground: #0E0F11;
    --captain-surface: #24252B;
    --captain-band: #1B1C20;
    --captain-ink: #ECEDEF;
    --captain-ink-2: #B0B4BC;
    --captain-ink-3: #989CA5;
    --captain-rim: rgba(255, 255, 255, .13);
    --captain-rim-strong: rgba(255, 255, 255, .2);
    --captain-rim-soft: rgba(255, 255, 255, .055);
    --captain-hover: rgba(255, 255, 255, .06);
    --captain-press: rgba(255, 255, 255, .10);
    --captain-scrim: rgba(0, 0, 0, .55);
    --captain-accent-ink: color-mix(in srgb, var(--captain-accent) 42%, #fff);
    --captain-accent-tint: color-mix(in srgb, var(--captain-accent) 24%, transparent);
    --captain-primary: #ECEDEF;
    --captain-primary-ink: #111214;
    --captain-danger: #FF8A75;
    --captain-success: #3DBB6E;
    --captain-warning: #E0A040;
    --captain-type-captain: #ECEDEF;
    --captain-sink: rgba(0, 0, 0, calc(.10 + .22 * var(--captain-depth)));
    --captain-sink-shadow: inset 0 1px 2px rgba(0, 0, 0, calc(.55 * var(--captain-depth))), 0 1px 0 rgba(255, 255, 255, calc(.07 * var(--captain-depth)));
    --captain-raise: 0 1px 2px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .06), 0 0 0 1px rgba(255, 255, 255, .06);
    --captain-highlight: rgba(255, 255, 255, .16);
    --captain-shadow: 0 1px 1px rgba(0, 0, 0, .45), 0 14px 34px rgba(0, 0, 0, .5);
    --captain-shadow-menu: 0 1px 2px rgba(0, 0, 0, .45), 0 16px 40px rgba(0, 0, 0, .55);
    color-scheme: dark;
  }
}

/* theme-independent: type, space, radius, size, motion, layers */
:where(:root) {
  --captain-font: "Instrument Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --captain-font-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  --captain-text-xs: 12px;
  --captain-text-sm: 13px;
  --captain-text-md: 14px;
  --captain-text-lg: 15px;
  --captain-text-xl: 17px;
  --captain-leading: 1.45;
  --captain-leading-tight: 1.25;
  --captain-weight: 400;
  --captain-weight-strong: 500;
  --captain-tracking: .003em;

  --captain-space-1: 4px;
  --captain-space-2: 8px;
  --captain-space-3: 12px;
  --captain-space-4: 16px;
  --captain-space-5: 24px;
  --captain-space-6: 32px;

  --captain-radius: 12px;
  --captain-radius-inner: max(3px, calc(var(--captain-radius) - 4px));
  --captain-radius-chip: max(2px, calc(var(--captain-radius) - 7px));
  --captain-radius-menu: max(4px, calc(var(--captain-radius) - 1px));

  --captain-control: 30px;
  --captain-control-touch: 44px;

  --captain-ease: cubic-bezier(.2, .7, .2, 1);
  --captain-ease-spring: cubic-bezier(.3, 1.4, .5, 1);
  --captain-spring: linear(0, .009 1%, .035 2.1%, .141 4.6%, .281 7.1%, .438 10%, .592 13.2%, .723 16.6%, .83 20.4%, .907 24.5%, .959 28.9%, .99 33.6%, 1.006 38.7%, 1.012 44.5%, 1.01 51.7%, 1.003 62%, 1);
  --captain-duration-fast: 120ms;
  --captain-duration: 200ms;
  --captain-duration-slow: 320ms;

  --captain-z-menu: 1000;
  --captain-z-sheet: 1100;
}

@media (prefers-reduced-motion: reduce) {
  :where(:root) {
    --captain-duration-fast: 0ms;
    --captain-duration: 0ms;
    --captain-duration-slow: 0ms;
    --captain-spring: linear(0, 1);
    --captain-ease-spring: linear;
  }
}
`;var Da=false;function Cn(t,a){U(()=>{if(!t||Da||!at)return;Da=true;let e=a.current?getComputedStyle(a.current):null;if(e&&e.getPropertyValue("--captain-transcript-gutter").trim())return;let i=(c,s)=>{if(document.getElementById(c))return;let r=document.createElement("style");r.id=c,r.textContent=s,document.head.prepend(r);};i("captain-transcript-css",na),getComputedStyle(document.documentElement).getPropertyValue("--captain-ground").trim()||i("captain-tokens-css",ea);},[t]);}var Pa=createContext(null);function bt(){let t=useContext(Pa);if(!t)throw new Error("useTranscript() must be used inside <Transcript.Root>.");return t}var ra=forwardRef(function(a,e){let{messages:i,defaultMessages:c,onAction:s,theme:r,accent:o,name:p="Captain",width:l,overscan:m=800,blocks:g,onLink:w,label:b="Conversation with the Captain",dir:x,injectStyles:A=true,className:C,style:I,children:Y}=a,[K,P]=useState(()=>c||[]),D=i||K,f=useRef(D);f.current=D;let u=useRef(null);Cn(A,u);let k=Ut(D,m),E=useRef(s);E.current=s;let B=useMemo(()=>({act:j=>E.current&&E.current(j),onLink:w,blocks:g,name:p}),[w,g,p]);useImperativeHandle(e,()=>({scrollToBlock:k.scrollToBlock,scrollToEnd:k.scrollToEnd,append:(...j)=>{i?Fa("append"):P(_=>[..._,...j]);},update:(j,_)=>{if(i){Fa("update");return}P(W=>{let it=W.findIndex(ot=>ot.id===j);if(it<0)return W;let rt=W.slice();return rt[it]=typeof _=="function"?_(W[it]):{...W[it],..._},rt});},get messages(){return f.current},get element(){return u.current}}),[k.scrollToBlock,k.scrollToEnd,i]),useEffect(()=>{at&&/^#ct-/.test(location.hash)&&k.scrollToBlock(decodeURIComponent(location.hash.slice(4)),false);},[]);let J=useMemo(()=>({list:k,messages:D,name:p,label:b}),[k,D,p,b]),Z={...o?{"--captain-accent":o}:null,...l?{"--captain-transcript-width":l+"px"}:null,...I};return jsx(Mt.Provider,{value:B,children:jsx(Pa.Provider,{value:J,children:jsx("div",{ref:u,className:T("ct",C),"data-theme":r,dir:x,style:Z,children:Y})})})}),Fa=t=>{typeof console<"u"&&console.warn(`captain-transcript: ${t}() only works without the messages prop. Change messages instead.`);},Sn=memo(function({message:a,fresh:e,skim:i,height:c,pos:s,size:r,name:o}){if(i)return jsxs("div",{className:"ct-row ct-skim","data-id":a.id,"data-skim":"","aria-hidden":"true",style:{height:c},children:[jsx("i",{}),jsx("i",{}),jsx("i",{})]});let p=a.role==="you"?"You":a.role==="captain"?a.name||o:void 0,l=a.role==="captain"&&(a.state||"done")!=="done"&&a.state!=="waiting";return jsx("article",{className:T("ct-row",e&&"new"),"data-role":a.role,"data-id":a.id,"aria-posinset":s,"aria-setsize":r,"aria-label":p,"aria-busy":l||void 0,tabIndex:-1,children:a.role==="you"?jsx(Qt,{message:a}):a.role==="captain"?jsx(ta,{message:a,name:o}):jsx(aa,{message:a})})});function ca({empty:t,className:a}){let{list:e,messages:i,name:c,label:s}=bt(),r=useCallback(l=>{if(l.key!=="PageDown"&&l.key!=="PageUp")return;let m=l.target.closest("article");if(!m||!m.parentElement)return;let g=l.key==="PageDown"?m.nextElementSibling:m.previousElementSibling;for(;g&&g.tagName!=="ARTICLE";)g=l.key==="PageDown"?g.nextElementSibling:g.previousElementSibling;g&&(l.preventDefault(),g.focus(),g.scrollIntoView({block:"nearest"}));},[]),o=i[i.length-1],p=!!o&&o.role==="captain"&&(o.state||"done")!=="done"&&o.state!=="waiting";return jsxs("div",{className:T("ct-sc",a),ref:e.scrollRef,onScroll:e.onScroll,onKeyDown:r,children:[i.length===0&&(t??jsxs("div",{className:"ct-empty",children:[jsx(Dt,{s:48}),jsxs("span",{children:["Tell the ",c," what to build."]})]})),jsx("div",{className:"ct-in",style:{paddingTop:e.padTop,paddingBottom:e.padBottom},children:jsx("div",{ref:e.rowsRef,className:"ct-rows",role:"feed","aria-label":s,"aria-busy":p||void 0,children:e.rows.map((l,m)=>jsx(Sn,{...l,pos:e.start+m+1,size:i.length,name:c},l.message.id))})})]})}function sa({children:t}){return jsx("div",{className:"ct-float",children:t})}function oa({children:t}){let{list:a}=bt();return a.atBottom?null:jsxs("button",{type:"button",className:"ct-chip",onClick:()=>a.scrollToEnd(true),children:[jsx(z,{i:"down",s:12}),t?t(a.unseen):a.unseen>0?`${a.unseen} new`:"Jump to latest"]})}function pa({children:t}){let{list:a}=bt(),e=a.waitingBelow;return e.length?jsxs("button",{type:"button",className:"ct-chip acc",onClick:()=>{let[i,c]=e[e.length-1];a.scrollToIndex(i,c,true);},children:[jsx(dt,{s:"waiting"}),t?t(e.length):`${e.length} needs you`]}):null}function la(){let{messages:t,name:a}=bt(),e=Gt(t,a);return jsx("div",{className:"ct-sr",role:"log","aria-live":"polite","aria-relevant":"additions",children:e.map((i,c)=>jsx("p",{children:i},e.length-c+":"+i))})}var da=forwardRef(function({empty:a,children:e,...i},c){return jsxs(ra,{ref:c,...i,children:[jsx(ca,{empty:a}),jsxs(sa,{children:[jsx(pa,{}),jsx(oa,{})]}),jsx(la,{}),e]})}),An={Root:ra,Viewport:ca,Float:sa,JumpToLatest:oa,NeedsYou:pa,Announcer:la};export{Ba as ActionButton,la as Announcer,ja as BLOCKS,Oa as BLOCK_STATES,Jt as BODIES,Sa as BlockView,na as CSS,Dt as CaptainMark,da as CaptainTranscript,ta as CaptainTurn,Rt as Code,aa as EventTurn,sa as Float,Pt as ICONS,z as Icon,oa as JumpToLatest,zt as MARKS,q as Mark,pa as NeedsYou,vt as Prose,ra as Root,ft as STATES,kt as Since,dt as StateGlyph,Et as TITLES,ea as TOKENS,ma as TYPES,An as Transcript,Mt as TranscriptContext,ca as Viewport,Qt as YouTurn,Ht as cells,Ct as copyText,da as default,wa as describe,Wt as estimate,qt as highlight,gt as hue,ya as offsets,Kt as rowAt,Bt as stateWord,_t as toText,Yt as tree,pt as typeOf,Gt as useAnnouncements,bt as useTranscript,Ut as useTranscriptList,$a as waitingIn};