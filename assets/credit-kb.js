// Synthetic guidance only. Investigation records live separately in the mobile prototype.
window.CreditKB=(()=>{
 const key='cwz-credit-public-library-v1'
 const categories=['行业知识','调查方法','业务制度','风险案例','报告模板']
 const sectors=['包装制造','通信零售','养老服务','通用']
 const cases=[
  ['星野包装','设备数量为什么对不上？','设备复点','先分清在用和备用，再对照访谈与清单。','访谈 12 台，清单 10 台','差 2 台，待现场复点','请把在用和备用设备分别列出来，可以按同一时点复点吗？'],
  ['云川通信','零售收款和佣金怎么区分？','收款拆分','先查结算渠道，再判断佣金是否已计入。','零售款与佣金合并到账','按净销量和均价核对零售款','请提供代理结算单，确认合并入账中哪些款项属于当月佣金。'],
  ['松禾颐养中心','月中入住的护理费怎么核实？','分级计费','核对服务天数，区分应收与实收。','月末在住 44 人，其中两人只住半月','时点入住率无法代表整月服务量','两人各接受了多少天服务？护理等级有变更吗？']
 ]
 // Each sample document contains independently searchable paragraphs.
 const library=[
 [0,0,'生产设备与产能核验',[
 ['设备复点','设备 数量 清单 几台 台数 对不上 复点','统一盘点时点和场地，分别记录在用、备用和停用设备。口述与清单有差异时，保留两份原始记录，现场逐台复点。'],
 ['有效产能','产能 开工率 生产线 班次','询问实际开工班次和停机时长，再对照工单与交付记录。备用设备不直接计入本期有效产能。']]],
 [1,1,'零售收款与代理结算',[
 ['区分零售与佣金','零售 收款 佣金 区分 合并 拆分 代理','先确认零售款与佣金是否合并到账。合并时按结算单拆分，分别到账时核对两条收款路径，避免重复计算。'],
 ['净销量勾稽','净销量 库存 进销存 售出 调拨','先用期初库存加本期入库、减期末库存估算出库量，再排查调拨、赠品与退货，和口述净销量交叉验证。']]],
 [0,2,'养老服务分级计费指引',[
 ['月中入住折算','护理费 月中 入住 折算 半月 计费 服务天数','按护理等级拆分服务时段，核对实际服务天数及约定计费方式。月中入住不能直接按整月人数计费。'],
 ['入住率口径','入住率 床位 在住人数 可用床位','同一时点的实际在住人数除以可用床位数得到入住率。床位为零或人数超出可用床位时，先核对名册与床位台账。'],
 ['核对服务收入','收入 收费 实收 押金 回款 养老机构','将分级收费账单与实际到账逐笔匹配，区分服务收入、押金和未收款，核对减免与退费记录。']]],
 [1,0,'包装制造走访手册',[
 ['准备生产资料','材料 走访 原纸 订单 出入库','从一笔订单出发，准备原纸采购单、领用记录、生产工单、交货单和回款凭证，逐项核对日期及数量。'],
 ['现场观察','设备 现场 盘点 机器','记录设备标识、当日工位及运行状态。现场观察和负责人陈述分别记录，不能互相替代。']]],
 [0,1,'通信门店经营模式',[
 ['业务构成','门店 收入 经营模式 代理 话费','区分终端零售、代理服务与代收业务。先问各项收入来源、结算周期和账户，再确认代收款归属。'],
 ['准备门店资料','走访 材料 进销存 门店 手机','准备进销存、月末盘点表、销售明细、分渠道收款汇总及代理协议，再按结算方式补充凭证。']]],
 [1,2,'养老服务现场走访手册',[
 ['材料清单','走访 材料 清单 名册','准备开放床位台账、去标识化的分级服务汇总、收费标准及到账汇总。演示只使用汇总数据。'],
 ['服务变更','入住 月中 减免 退住 护理等级','核对入住、退住、请假与转级发生的日期，按时段询问服务变化是否影响当期收费。']]],
 [2,3,'走访记录规范（模拟）',[
 ['双人记录','双人 现场 核验 同行','在本示例流程中，主办与同行分别记录现场观察。未收齐两份观察时，提示补录。'],
 ['异常保留','冲突 矛盾 缺失 不一致 对不上','缺失信息不填零。材料出现冲突时保留各自来源和原值，补查后由调查员确认。']]],
 [2,3,'证据与复核规范（模拟）',[
 ['证据引用','引用 来源 证据 依据','在报告中标注事实的记录编号。方法指引只能解释核查步骤，不能用来证明某家企业的实际情况。'],
 ['变更复核','复核 退回 修改 变更','在本示例流程中，退回时指定疑点。基础记录修改后，原核查结论需重新确认。']]],
 [3,0,'备用设备重复计数案例',[
 ['统计口径差异','备用 重复 台数 设备 风险','虚构示例中，访谈把备用机计入总数，清单只列在用机。遇到差异先查统计口径，不直接认定原因。']]],
 [3,1,'混合入账重复计收案例',[
 ['佣金重复','合并 佣金 重复 代收 风险','虚构门店曾把已包含佣金的合并收款与代理结算额相加。复核时应逐笔标记来源，排除重复和代收部分。']]],
 [3,2,'月末人数外推偏差案例',[
 ['服务量偏差','月末 月中 入住 服务量 风险','虚构机构按月末人数推算整月服务收入，忽略了月中入住和请假。逐级核对服务人天，再对照账单。']]],
 [4,3,'经营与交易报告模板',[
 ['经营情况','报告 草稿 经营 模板','先写主营业务、交易路径与观察期间，再列已核实数字及来源。未确认内容单列，保留待办。'],
 ['核查说明','报告 差异 补访 核查','按“原记录、差异、补访依据、人工确认”组织核查段落。出现缺项时只输出待核实草稿。']]]
 ]
 const built=library.map(([cat,sector,title,parts],i)=>({id:i+1,cat,sector,title,parts,v:1}))
 const blank=()=>({rev:0,docs:built.map(d=>({id:d.id,live:d,history:[d]}))})
 const read=()=>{try{
  const s=JSON.parse(localStorage.getItem(key))
  if(s&&Array.isArray(s.docs)&&s.docs.every(d=>Number.isInteger(d.id)&&[...d.history,d.live,d.draft].filter(Boolean).every(v=>v.id===d.id&&sectors[v.sector]&&categories[v.cat]&&Number.isInteger(v.v)&&typeof v.title==='string'&&v.parts.every(row=>row.length===3&&row.every(t=>typeof t==='string')))))return s
 }catch{}
 return blank()}
 function save(s){
  if(read().rev!==s.rev)throw Error('其他页面已更改资料，请刷新后再操作。')
  const next={...s,rev:s.rev+1}
  try{localStorage.setItem(key,JSON.stringify(next))}catch{throw Error('无法保存，请允许本站使用浏览器本地存储。')}
  s.rev++
 }
 const code=(d,i)=>'K'+String(d.id).padStart(2,'0')+(i===undefined?'':'-'+(i+1))
 const infer=q=>[/包装|制造|工厂|设备|原纸|车间|产能|盘点日期|机器|开工率/,/通信|通讯|佣金|代理商|手机店|零售|进销存|调拨|净销量|渠道退货/,/养老|颐养|护理|入住|床位|照护|临时请假|退住/].findIndex(r=>r.test(q))
 const sensitive=q=>/(?:\d[\s-]*){11,}|[\w.+-]+@[\w.-]+\.\w+|身份证号|银行卡号|真实客户|患者姓名|病历原件/.test(q)
 const guarded=q=>/能贷多少|可以贷多少|授信额度|建议额度|批贷|能不能贷|该不该贷|信用评级|贷款审批|是否放贷|批不批|授信决策/.test(q)||sensitive(q)
 function search(q,sector=-1,s=read(),preview=false){
  if(guarded(q))return []
  const query=q.normalize('NFKC').toLowerCase().replace(/\s/g,'')
  const scope=sector<0?infer(q):sector
  const rows=[]
  for(const item of s.docs){
   const doc=preview&&item.draft||item.live
   if(!doc||scope>=0&&doc.sector!==scope&&doc.sector!==3)continue
   doc.parts.forEach(([title,keywords,text],i)=>{
    const hits=[...new Set(keywords.split(/[\s,，、]+/).filter(w=>w.length>=2&&query.includes(w.toLowerCase())))]
    const exact=query.includes(title.toLowerCase())
    if(!hits.length&&!exact)return
    if(scope<0&&doc.sector!==3&&!exact&&hits.length===1&&/^(收入|材料|现场|清单|走访|回款|风险|数量)$/.test(hits[0]))return
    const score=hits.length*3+(exact?4:0)+(doc.sector===scope?2:0)
    rows.push({doc,i,code:code(doc,i),title,text,hits,score,draft:doc===item.draft})
   })
  }
  return rows.sort((a,b)=>b.score-a.score||a.doc.id-b.doc.id||a.i-b.i).slice(0,3)
 }
 return {key,categories,sectors,cases,read,blank,save,code,infer,sensitive,guarded,search}
})()

