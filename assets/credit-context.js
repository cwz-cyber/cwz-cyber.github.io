// The same snapshot is used for the local model and the paired experiment.
function creditSnapshot(x,q) {
 const a=profiles[x.id],archive=recorded(x)
 const evidence=Object.fromEntries([...refs(x)].map(k=>[ids[k],archive[k]]))
 const checks=[]
 if(x.first){
  if(x.id===0||x.id===3){
   checks.push(gap(x)===null?'数量缺失，差额不可计算。':'设备数量差额 '+gap(x)+' 台。')
  }else{
   const z=issues(x,a)
   checks.push(z[0].slice(0,2).join('。'))
   if(x.id===1&&x.v!==null)checks.push(z[1][1])
  }
 }
 const methods=(KB?.search(q,x.id,knowledge)||[]).map(h=>[h.code+' V'+h.doc.v,h.text])
 return {company:a.name,stage:label(x),confirmed:[0,1,2].filter(i=>x.checked&(1<<i)).map(i=>ids['S'+(i+1)]),evidence,checks,methods,question:q}
}
