'use strict'
const paths={
clock:'M3 12a9 9 0 1 0 2-5L3 9M3 4v5h5M12 7v5l3 2',
write:'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M10 14l4-1 8-8-3-3-8 8z',
settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z',
care:'M3 21V6h18v15M1 21h22M9 21v-5h6v5M10 10h4M12 8v4M8 6V3h8v3',
camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 18h4',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
folder:'M3 5h7l2 3h9v12H3zM3 11h18',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6',
check:'M3 4h14v5M3 4v16h10M6 9h6M6 13h4M13 16l3 3 6-8',file:'M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6M9 16h6',
back:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',next:'M9 5l7 7-7 7',menu:'M3 5h18M3 12h18M3 19h18',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v5M12 7v.5',reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 6 0 0 1 16 0v2',
factory:'M3 20V5h4l1 8 6-4v4l7-4v11zM7 17h1m4 0h1m4 0h1',
cube:'M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5',
shop:'M3 10l2-7h14l2 7a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 13v8h14v-8M10 21v-5h4v5',
close:'M5 5l14 14M19 5 5 19',alert:'M12 3 2 21h20zM12 9v5M12 17v.3',ok:'M3 12l6 6L21 5',
ai:'M10 3q0 9-8 10 8 0 8 9 1-9 9-9-8-1-9-10zM19 2v6m-3-3h6',eye:'M2 12q10-15 20 0-10 15-20 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
down:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',edit:'m3 17 13-13 4 4-13 13H3zM13 7l4 4',book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15'
};
Object.assign(paths,{find:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',plus:'M12 4v16M4 12h16',flow:'M8 2h8v6H8zM2 16h8v6H2zM14 16h8v6h-8zM12 8v4m-6 4v-4h12v4'})
const K=window.CreditKB,{categories:cats,sectors,cases,code}=K
const $=id=>document.getElementById(id), panel=$('panel')
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const I=k=>k?`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`:''
const tile=(k,n)=>`<span class="tile c${n}">${I(k)}</span>`
const btn=(a,t,c='btn',k='')=>`<button data-a="${a}" class="${c}">${I(k)}${t}</button>`
const main=(a,t,k)=>btn(a,t,'btn primary',k)
const link=(a,t)=>btn(a,t,'text')
const badge=(t,c='blue')=>`<span class="pill ${c}">${t}</span>`
const sel=(id,label,opts,n,all=false)=>`<select aria-label="${label}" id="${id}">${all?' <option value="-1">'+label+'</option>':''}${opts.map((o,i)=>`<option value="${i}" ${i===n?'selected':''}>${o}</option>`).join('')}</select>`
const mobile='./credit-workbench.html?from=product'
const menu={home:['知识库概览','grid','查看已发布的知识，或选择一家虚构企业测试问答。'],docs:['文档管理','folder','维护文档、适用行业和版本。只有审核发布后的版本会进入移动端。'],chunks:['知识切片','layers','按独立的调查问题拆分内容，点击任一切片查看所属文档。'],test:['检索测试','find','输入调查问题，查看命中的切片、排序依据及移动端引用。'],review:['审核发布','check','对照新旧内容，检查是否混入企业事实、敏感信息或未经证实的判断。'],plan:['AI 产品方案','flow','个人延伸设计 · 面向客户经理与知识运营人员的调查辅助方案']}
const catIcons=['book','find','check','alert','file'],caseIcons=['factory','shop','care']
const keyName=()=>location.hash.slice(1).split('/')[0]
let db=K.read(),page='home',cat=-1,scope=-1,status=-1,query='',scenario=0,question=cases[0][1],preview=false,active,work,timer
const live=()=>db.docs.map(e=>e.live).filter(Boolean)
const latest=e=>e.draft||e.live||e.history.at(-1)
const state=e=>e.draft?e.wait?2:1:e.live?0:3
const states=['已发布','草稿','待审核','已失效']
const stateTag=e=>badge(states[state(e)],['green','blue','orange','purple'][state(e)])
const itemById=id=>db.docs.find(d=>d.id===+id)
function note(t){clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=t;timer=setTimeout(()=>$('toast').hidden=true,3200)}
function go(s){if(location.hash==='#'+s)route();else location.hash=s}
function route(){
 panel.close()
 db=K.read()
 page=Object.hasOwn(menu,keyName())?keyName():'home'
 const [,arg]=location.hash.slice(1).split('/')
 cat=page==='docs'&&cats[+arg]?+arg:-1
 if(page==='test'&&arg==='3'){scenario=-1;question='双人现场核验要记录什么？';preview=false}
 if(page==='test'&&cases[+arg]){scenario=+arg;question=cases[scenario][1];preview=false}
 scope=-1;status=arg==='live'?0:-1;query=''
 render()
 if(page==='chunks'&&itemById(arg))detail(+arg)
 window.scrollTo(0,0)
}
function render(){
 const waiting=db.docs.filter(e=>e.wait).length
 const [title,,intro]=menu[page]
 document.title=title+' · 信调智能体'
 $('nav').innerHTML=Object.entries(menu).map(([id,[title,k]])=>`${id==='home'?'<div class="caption">知识管理</div>':id==='test'?'<div class="caption">测试与发布</div>':id==='plan'?'<div class="caption">产品设计</div>':''}<a class="navlink ${page===id?'on':''}" href="#${id}">${I(k)}${title}${id==='review'&&waiting?badge(waiting,'orange'):''}</a>`).join('')
 $('foot').innerHTML=`<div class="help"><b>${I('info')} 本地演示环境</b><small>仅使用虚构资料。更改只保存在本浏览器，请勿录入真实信息。</small></div>${btn('reset','重置知识库','navlink','reset')}<a class="navlink" href="./product/index.html#credit">${I('back')}返回作品集</a>`
 $('head').innerHTML=`<div class="row crumb"><span class="muted">知识管理后台</span>${I('next')}${title}</div><div class="spacer"></div>${badge('模拟数据','green')}<a class="btn" href="${mobile}">${I('phone')}移动端问答</a><span class="cent avatar">研</span><span class="role sub">演示账号</span>`
 const actions={home:btn('test','检索测试','btn','find')+main('import','导入样稿','plus'),docs:main('import','导入样稿','plus'),chunks:btn('docs','文档管理','btn','folder'),test:btn('reset','重置知识库','btn','reset'),plan:'<a class="btn" href="./credit-investigation.html?from=product">调研与验收用例 ↗</a>'}
 $('page').innerHTML=`<div class="heading between"><div><h1>${title}</h1><p>${intro}</p></div><div class="action">${actions[page]||''}</div></div>`+({home,docs:listing,chunks:listing,test:testPage,review,plan}[page])()+`<div class="between" style="margin-top:22px"><small>个人延伸原型 · 虚构文档 · 本地规则检索</small><a class="text" href="./product/index.html#credit">返回作品集 ↗</a></div>`
 if($('results'))results()
}
const art=`<svg class="art" viewBox="0 0 160 146" aria-hidden="true"><defs><linearGradient id="deck" x2=".9" y2="1"><stop stop-color="#cce8ff"/><stop offset="1" stop-color="#6595ff"/></linearGradient><linearGradient id="book" x2=".7" y2="1"><stop stop-color="#87c5ff"/><stop offset="1" stop-color="#2c5be1"/></linearGradient></defs><g stroke="#7babfa" opacity=".7" fill="none" stroke-dasharray="3 4"><path d="m6 110 82-46 65 32M36 132l110-63M29 45l120 66"/></g><path fill="url(#deck)" d="m17 91 68-35 62 32v8l-68 38-62-35z"/><path fill="#f6fbff" d="m17 91 68-36 62 33-68 37z"/><path fill="#6f9fff" d="M38 91V37l13-7 18 8 9 11 42 20v46l-10 5z"/><path fill="#fff" stroke="#bad7ff" stroke-width="2" d="M50 75V24l66 28v59z"/><path stroke="#98c4ff" stroke-width="4" d="m61 41 40 17M61 51l24 11"/><path fill="url(#book)" d="m37 52 75 32 13-12-14 48-74-32z"/><path fill="#325de0" d="m111 84 14-12-3 39-11 9z"/><path fill="#f4fcff" d="M78 76q0 11-11 10 11 6 11 16 1-11 11-10-10-5-11-16"/><path fill="#488aff" d="M129 14q0 16-15 17 15 1 15 16 1-15 16-16-15-1-16-17M26 16q0 9-9 10 9 0 9 9 1-9 10-9-10-1-10-10"/></svg>`
function home(){
 const docs=live(),parts=docs.flatMap(d=>d.parts).length
 const stats=[['知识库',cats.length,'book','docs'],['生效文档',docs.length,'file','live'],['有效切片',parts,'layers','chunks'],['待审核',db.docs.filter(e=>e.wait).length,'check','review']]
 return `<section class="stats">${stats.map(([t,n,k,a],i)=>btn(a,tile(k,i)+`<div><div class="muted">${t}</div><strong>${n}</strong></div>`,'box metric row')).join('')}</section>
 <div class="cols"><section class="box"><div class="hd between"><h2>知识库分布</h2>${link('docs','全部文档 →')}</div>
 <div class="rail">${cats.map((c,i)=>`<span class="c${i}" style="flex:${docs.filter(d=>d.cat===i).flatMap(d=>d.parts).length}"></span>`).join('')}</div>
 <div class="lib">${cats.map((c,i)=>{const group=docs.filter(d=>d.cat===i);return btn('cat:'+i,tile(catIcons[i],i)+`<div class="fill"><b>${c}库</b><small>${['经营模式与行业口径','访谈提纲与核查步骤','虚构流程与记录要求','常见偏差与核实方法','报告结构与引用规范'][i]}</small></div><div class="num">${group.length}<small>文档</small></div><div class="num">${group.flatMap(d=>d.parts).length}<small>切片</small></div>${I('next')}`,'item')}).join('')}</div></section>
 <section class="box"><div class="hero">${art}<div class="eyebrow">问答体验</div><h2>从检索到回答</h2><p>选择一项首访任务，查看助手如何引用知识。</p></div>
 <div class="scenario">${cases.map(([name,q],i)=>btn('sample:'+i,tile(caseIcons[i],[0,2,1][i])+`<div class="fill"><b>${name}</b><small>${q}</small></div>${I('next')}`,'item')).join('')}</div></section></div>
 <div class="box hd between" style="margin-top:20px"><div class="row">${tile('flow',0)}<div><b>AI 产品方案与能力架构</b><p class="sub">知识如何指导追问，企业事实由谁确认？</p></div></div><a class="text" href="#plan">查看方案 →</a></div>`
}
function listing(){
 const chunks=page==='chunks'
 return `<section class="box"><div class="tools"><input id="q" type="search" aria-label="搜索" placeholder="搜索文档、切片或关键词" value="${esc(query)}">${sel('cat','全部知识库',cats,cat,true)}${sel('scope','全部行业',sectors,scope,true)}${chunks?'':sel('state','全部状态',states,status,true)}</div><div id="results"></div></section>`
}
function results(){
 const chunk=page==='chunks'
 const docs=db.docs.filter(e=>chunk?e.live:status===0?e.live:status<0||state(e)===status).map(e=>[e,chunk||status===0?e.live:latest(e)]).filter(([,d])=>(cat<0||cat===d.cat)&&(scope<0||scope===d.sector))
 const match=(d,p)=>(code(d)+' '+d.title+' '+p.flat().join(' ')).toLowerCase().includes(query.toLowerCase().trim())
 const rows=docs.filter(([,d])=>match(d,d.parts))
 const list=rows.flatMap(([e,d])=>d.parts.map((p,i)=>match(d,p)?part(d,i):'').filter(Boolean))
 $('results').innerHTML=!(chunk?list:rows).length?'<div class="empty">未找到匹配的内容。请调整搜索词或筛选条件。</div>':chunk?`<div class="pad stack"><small>共 ${list.length} 条已发布切片 · 在所属文档中编辑，审核后生效</small>${list.join('')}</div>`:
 `<div class="scroller"><table><thead><tr>${['文档名称','所属知识库','行业','切片','最新状态','操作'].map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody>${rows.map(([e,d])=>`<tr><td><button data-a="detail:${d.id}"><b>${esc(d.title)}</b><small>${code(d)} · V${d.v}${e.live&&e.draft&&status!==0?'　V'+e.live.v+' 生效中':''}</small></button></td><td>${cats[d.cat]}</td><td>${sectors[d.sector]}</td><td>${d.parts.length}</td><td>${status===0?badge('已发布','green'):stateTag(e)}</td><td>${link('detail:'+d.id,'查看详情')}</td></tr>`).join('')}</tbody></table></div><div class="hd between"><small>共 ${rows.length} 份文档</small>${link('reset','重置知识库')}</div>`
}
function part(d,i,action=true){
 const [title,keys,txt]=d.parts[i]
 return `<div class="chunk"><div class="between"><b>${esc(title)}</b><small>${code(d,i)} · V${d.v}</small></div><p>${esc(txt)}</p><div class="between"><small>${esc(keys)}</small>${action?link('detail:'+d.id,esc(d.title)+' ↗'):''}</div></div>`
}
function tabs(a,labels,n){
 return '<div class="tabs">'+labels.map((s,i)=>btn(a+':'+i,s,'tab'+(n===i?' on':''))).join('')+'</div>'
}
function testPage(){
 const company=cases[scenario]
 const offTopic=cases.some(([name],i)=>i!==scenario&&question.includes(name))
 const hits=offTopic?[]:K.search(question,scenario,db,preview)
 const top=hits[0]
 return `<section class="box pad stack"><div class="between"><b>选择调查上下文</b>${tabs('mode',['已发布','含草稿预览'],+preview)}</div>
 ${tabs('sample',[...cases.map(c=>c[0]),'通用咨询'],scenario<0?3:scenario)}
 <div class="row"><input aria-label="检索问题" id="ask" class="fill" maxlength="160" value="${esc(question)}">${main('search','运行检索','find')}</div>
 <small>${company?'限'+sectors[scenario]+'与通用知识。':'根据问题中的行业词筛选。'}每个命中标签加 3 分，包含完整切片标题加 4 分，行业一致加 2 分。最多展示 3 条，分数只用于排序。</small></section>
 <div class="cols" style="margin-top:18px"><section class="box pad stack"><div class="between"><h2>召回结果 · ${hits.length}</h2>${badge(preview?'含未发布内容':'已发布版本',preview?'orange':'green')}</div>
 ${hits.map(({doc:d,i,score,hits,draft},n)=>`<div class="stack"><div class="row"><b class="text">${n+1}　${score} 分</b>${draft?badge('草稿','orange'):''}${hits.map(t=>'<mark class="tag">'+esc(t)+'</mark>').join('')}</div>${part(d,i)}</div>`).join('')||'<div class="empty">没有命中可用切片。请换用业务关键词，或检查行业和发布状态。</div>'}</section>
 <section class="box pad stack"><h2>方法指引预览</h2>${top?`<div class="answer">${esc(top.text)}</div><div class="between"><small>${top.code} · V${top.doc.v} · ${esc(top.doc.title)}</small>${link('detail:'+top.doc.id,'查看原文')}</div>`:'<p>本次不提供知识库引用。</p>'}
 ${company?`<div class="cut"></div><b>${company[0]} · 模拟首访</b><p class="sub">${company[4]}。企业记录由移动端单独读取，不计入知识库得分。</p>`:''}
 ${offTopic?'<div class="hint warn">问题提到其他企业，请先切换到对应任务。</div>':preview?'<div class="hint warn">草稿不会进入移动端。审核通过后切回已发布版本试问。</div>':main('mobile','在移动端试问','phone')}
 <small>只传递当前问题与案例选择。移动端独立判断证据缺口和计算结果。</small></section></div>`
}
function review(){
 const pending=db.docs.filter(e=>e.draft).sort((a,b)=>+!!b.wait-+!!a.wait)
 return `<section class="box pad stack"><div class="between"><h2>审核队列 · ${pending.length}</h2>${btn('docs','从文档创建修订')}</div>
 <div class="hint">演示账号模拟编辑与审核两个角色。提交后草稿锁定，审核通过才会替换当前版本。可在文档详情中停用或从历史版本重新提审。</div>
 ${pending.map(e=>`<div class="item">${tile('file',e.draft.cat)}<div class="fill"><b>${esc(e.draft.title)}</b><small>${e.live?'V'+e.live.v+' → ':''}V${e.draft.v} · ${sectors[e.draft.sector]}</small></div>${stateTag(e)}${link('detail:'+e.id,e.wait?'对比审核':'查看草稿')}</div>`).join('')||`<div class="empty">暂无待处理版本。${link('detail:3','试着修订养老计费指引 →')}</div>`}</section><div class="box pad stack" style="margin-top:18px"><h2>发布记录</h2>${db.docs.filter(e=>e.history.length).map(e=>`<div class="between"><div class="fill">${esc(e.history.at(-1).title)} <small>· ${e.history.length} 个版本</small></div>${link('detail:'+e.id,e.live?'查看 V'+e.live.v:'已失效 · 查看历史')}</div>`).join('')}</div>`
}
function pop(title,body,actions){
 panel.innerHTML=`<div class="openTop between"><h2 id="dialogTitle">${title}</h2><button class="square" data-a="close" aria-label="关闭">${I('close')}</button></div><div class="inside pad stack">${body}</div><div class="dock row"><div id="msg" role="alert" class="fill"></div>${actions}</div>`
 panel.setAttribute('aria-labelledby','dialogTitle')
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function detail(n,v){
 const e=itemById(n);if(!e)return
 active=e
 const old=v!==undefined,d=old?e.history.find(z=>z.v===v):latest(e)
 const changes=!!(e.draft&&e.live&&!old)
 const header=`<div class="between"><h2>${esc(d.title)}</h2>${old?badge('历史版本','purple'):stateTag(e)}</div>
 <small>${code(d)} · V${d.v}　${cats[d.cat]}库 / ${sectors[d.sector]}　${d.parts.length} 条切片</small>`
 const history=e.history.length?`<div class="cut"></div><b>发布历史</b>${e.history.slice().reverse().map(z=>`<div class="between"><small>V${z.v} · ${esc(z.title)} ${e.live===z||z.v===e.live?.v?' · 生效中':''}</small>${link('past:'+z.v,'查看版本')}</div>`).join('')}`:''
 const content=doc=>doc.parts.map((_,i)=>part(doc,i,false)).join('')
 const actions=old?btn('detail:'+e.id,'返回详情')+(!e.draft?main('recover:'+v,'恢复为新草稿'):''):e.wait?btn('reject','退回修改')+main('approve','通过并发布','check'):(e.live&&!e.draft?btn('retire','设为失效'):'')+btn('edit','编辑切片','btn','edit')+(e.draft?main('submit','提交审核'):main('try','检索测试','find'))
 pop(old?'历史版本':e.wait?'审核版本':'文档详情',header+(changes?`<div class="hint">当前生效 V${e.live.v} · ${esc(e.live.title)} · ${cats[e.live.cat]} / ${sectors[e.live.sector]}</div><details ${e.wait?'open':''}><summary>查看当前生效内容</summary><div class="stack">${content(e.live)}</div></details><b>拟发布版本 V${d.v}</b>`:'')+content(d)+(old?'':history),actions)
}
const templates=[
 ['访谈时点核对',0,'盘点日期,统计时点','核对盘点日期与访谈日期。存在跨期变动时，单列期间新增和停用设备。','统计时点不同时，先记录两份资料的日期，再对照调拨及维修记录。'],
 ['渠道退货复核',1,'渠道退货,退款日期','按订单号核对渠道退货与退款日期，分别保留原销售和退货记录。','核对退货入库日期，避免将退回设备误作新增进货。'],
 ['临时请假核对',2,'临时请假,请假天数','按服务约定确认临时请假是否减免费用，再核对账单调整记录。','核对请假天数和实际服务日期，避免重复扣减同一时段。']
]
function importDoc(i=0){
 const [title,s,keys,...lines]=templates[i]
 work={id:Math.max(...db.docs.map(e=>e.id))+1,cat:1,sector:s,title,v:1,parts:lines.map((t,j)=>[j?title+'补查':title,keys.replace(',',' '),t])}
 active=null
 pop('导入模拟文档',`<div class="hint">仅使用下列虚构样稿。每段拆分为一条切片，预览后可修改标题、关键词及正文。</div>${tabs('template',templates.map(t=>sectors[t[1]]),i)}<b>${title}.txt</b><div class="chunk">${lines.map(t=>'<p>'+t+'</p>').join('')}</div><small>按段落解析 · 共 ${lines.length} 条</small>`,btn('close','取消')+main('edit','预览切片'))
}
function editor(){
 if(active){work=structuredClone(latest(active));work.v=active.history.length+1}
 pop('编辑文档与切片',`<div class="hint">仅限虚构示例，修改保存在本浏览器。请勿粘贴客户资料、内部政策或身份信息。</div>
 <label>文档标题<input id="docTitle" maxlength="42" value="${esc(work.title)}"></label>
 <div class="split"><label>知识分类${sel('docCat','知识分类',cats,work.cat)}</label><label>适用行业${sel('docSector','适用行业',sectors,work.sector)}</label></div>
 ${work.parts.map(([h,k,p],i)=>`<div class="chunk stack"><b>切片 ${i+1}</b><label>小标题<input id="h${i}" maxlength="32" value="${esc(h)}"></label><label>检索关键词 · 用空格分隔<input id="k${i}" maxlength="90" value="${esc(k)}"></label><label>正文<textarea id="p${i}" rows="3" maxlength="260">${esc(p)}</textarea></label></div>`).join('')}`,btn('close','取消')+main('save','保存草稿'))
}
function saveDraft(){
 const d={...work,title:$('docTitle').value.trim(),cat:+$('docCat').value,sector:+$('docSector').value,parts:work.parts.map((_,i)=>['h','k','p'].map(k=>$(k+i).value.trim()))}
 if([d.title,...d.parts.flat()].some(t=>t.length<2||K.sensitive(t)))throw Error('内容过短或疑似含个人信息，请检查。')
 const e=active||{id:d.id,history:[]}
 if(!active)db.docs.unshift(e)
 e.draft=d;e.wait=false
 commit('已保存草稿');detail(d.id)
}
function commit(msg){
 try{K.save(db)}catch(err){db=K.read();panel.close();render();throw err}
 panel.close();render();note(msg)
}
function plan(){
 const n=scenario<0?0:scenario,c=cases[n],hit=K.search(c[1],n,db)[0]
 const blocks=[['客户经理','带着疑点提问'],['上下文选择','行业与调查任务'],['知识检索','已发布的方法'],['证据与计算','记录与规则校验'],['人工核实','追问、补访、复核']]
 return `<div class="stack">
 <section class="box pad stack"><div class="between"><h2>怎样让每次追问有依据？</h2>${badge('个人延伸设计')}</div>
 <p>客户经理在现场需要知道下一步问什么，复核人需要知道数字来自哪里。为此，将可复用的行业知识和单户企业的事实分开维护。助手提出核查建议，证据取舍和报告复核由人完成。</p>
 <div class="between"><b>能力架构 · 一次问答</b>${tabs('planCase',cases.map(a=>a[0]),n)}</div>
 <div class="flow">${blocks.map(([a,b],i)=>`<div class="cell c${i}"><b>${a}</b><small>${b}</small></div>`).join(I('right'))}</div>
 <div class="hint"><b>${c[0]}　</b>${c[1]}</div>
 <div class="trio">${[['知识库提供核查方法',hit?hit.code+' · V'+hit.doc.v+'　'+hit.text:'没有可用方法，请检查发布状态。'],['任务提供事实',c[4]+'。'+c[5]+'。'],['建议的下一问',c[6]]].map(([t,p],i)=>`<div class="chunk stack">${tile(['book','file','ai'][i],i)}<b>${t}</b><p>${esc(p)}</p></div>`).join('')}</div>
 <div class="between"><small>虚构首访示例 · 下列操作可验证当前发布版本</small>${main('sample:'+n,'检索并试问','right')}</div></section>
 <div class="split"><section class="box pad stack"><h2>知识运营与发布</h2><p>运营人员选择虚构样稿，按段落解析并补充关键词、行业与版本。审核者对照旧版检查准确性和适用范围。通过后替换生效版本，失效后停止引用，历史版本可恢复为新草稿。</p><div class="row">${link('docs','查看文档 →')}${link('review','查看审核队列 →')}</div></section>
 <section class="box pad stack"><h2>产品边界与后续设计</h2><p>公开页面模拟审核并提供规则问答。本地实验后端将可见证据、规则验算和最多 3 个检索片段传给大模型生成回答。返回的引用必须属于当前记录，模型草稿须人工确认。后续考虑混合检索和重排。</p></section></div>
 <section class="box pad stack"><div class="between"><h2>验收设计与失败处理</h2><a class="text" href="./credit-evaluation.html">30 题对照与失败记录 →</a></div>${[['材料不全','未采集的记录不能作为事实来源。无知识命中时不显示知识引用，必要时提示补查。'],['版本变动','草稿和退回内容不对外生效。发布后同题重问应引用新版，失效切片不再返回。'],['信息隔离','切换企业后仅查询当前任务证据。企业数据不进入公共知识库，不输出授信决策。'],['模型实测','固定 30 道题，规则版通过 12 题，模型版通过 28 题。两次引用内部验算字段，均计失败。后续需要独立留出题和业务人员复核。']].map(([a,b])=>`<div class="item"><b>${a}</b><p class="fill sub">${b}</p></div>`).join('')}</section>
 </div>`
}
function run(action){
 const [a,z]=action.split(':'),i=Number(z)
 const e=active
 switch(a){
 case 'test':case 'docs':case 'review':case 'chunks':go(a);break
 case 'live':go('docs/live');break
 case 'cat':go('docs/'+i);break
 case 'import':importDoc();break
 case 'template':importDoc(i);break
 case 'close':panel.close();break
 case 'detail':detail(i);break
 case 'past':detail(e.id,i);break
 case 'edit':editor();break
 case 'save':saveDraft();break
 case 'submit':e.wait=true;commit('已提交模拟审核');go('review');break
 case 'reject':e.wait=false;commit('已退回草稿');break
 case 'approve':
  if(!e.wait||!e.draft)return
  e.live=e.draft;e.history.push(e.live);delete e.draft;e.wait=false
  commit('本地发布成功');detail(e.id);break
 case 'retire':
  pop('设为失效','<p>确认停用这份文档？移动端将不再引用其切片。你可以通过历史版本重新提审。</p>',btn('close','取消')+main('stop','确认失效'));break
 case 'stop':delete e.live;commit('已停止引用');break
 case 'recover':
  e.draft={...e.history.find(d=>d.v===i),v:e.history.length+1};commit('已恢复为草稿');detail(e.id);break
 case 'try':{
  const d=latest(e)
  scenario=d.sector===3?-1:d.sector
  question=d.id<=3?cases[d.id-1][1]:d.parts[0][0]+'怎么核实？'
  preview=false;panel.close()
  if(page!=='test')go('test');else render()
  break}
 case 'sample':
  scenario=i===3?-1:i
  preview=false;question=cases[i]?.[1]||'双人现场核验要记录什么？'
  if(location.hash!=='#test/'+i)go('test/'+i);else render()
  break
 case 'planCase':scenario=i;render();break
 case 'mode':case 'search':{
  const q=$('ask').value.trim()
  if(!q||K.sensitive(q))throw Error('请输入虚构业务问题，请勿带入个人信息。')
  if(a==='mode')preview=!!i
  question=q;render();break}
 case 'mobile':
  if(preview)return
  if($('ask').value.trim()!==question)throw Error('问题有改动，请先运行检索。')
  if(K.guarded(question))throw Error('仅支持模拟调查问题。')
  sessionStorage.setItem('credit-kb-handoff',JSON.stringify({q:question,s:scenario}))
  location.href=mobile+'&kb=trial';break
 case 'reset':pop('重置模拟知识库','<p>仅清除当前浏览器的知识库修订和导入记录，恢复内置样例。不会清除移动端调查进度。</p>',btn('close','取消')+main('resetYes','恢复样例'));break
 case 'resetYes':db={...K.blank(),rev:db.rev};commit('已恢复内置样例');go('home');break
 }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-a]');if(!b)return
 try{run(b.dataset.a)}catch(err){if(panel.open)$('msg').textContent=err.message;else note(err.message)}
})
document.addEventListener('input',ev=>{
 const {id,value}=ev.target
 if(id==='q'){query=value;results()}
 if(['cat','scope','state'].includes(id)){
  if(id==='cat')cat=+value
  if(id==='scope')scope=+value
  if(id==='state')status=+value
  results()
 }
})
document.addEventListener('keydown',ev=>{if(ev.target.id==='ask'&&!ev.isComposing&&ev.key==='Enter')document.querySelector('[data-a=search]').click()})
window.addEventListener('hashchange',route)
window.addEventListener('pageshow',()=>{if(K.read().rev!==db.rev)route()})
window.addEventListener('storage',ev=>{if(ev.key===K.key&&!panel.open)route()})
route()

