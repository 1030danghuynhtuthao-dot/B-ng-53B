/* DENSITY 53B calculation engine. Only verified source cells are eligible. */
(() => {
  const D=window.TABLE53B;
  const key=(d,t)=>`${Number(d).toFixed(1)}|${Number(t).toFixed(2)}`;
  const cell=(d,t)=>Object.prototype.hasOwnProperty.call(D.cells,key(d,t))?D.cells[key(d,t)]:null;
  const bracket=(x,min,step,count)=>{
    const p=(x-min)/step;
    if(!Number.isFinite(p)||p < -1e-8||p > count-1+1e-8)return null;
    const lo=Math.floor(p+1e-9),hi=Math.min(lo+1,count-1);
    return {lo,hi,f:p-lo};
  };
  function forward(d,t){
    const db=bracket(d,D.observedDensity.min,D.observedDensity.step,D.observedDensity.count);
    const tb=bracket(t,D.temperature.min,D.temperature.step,D.temperature.count);
    if(!db||!tb)return {ok:false,reason:"OUT_OF_RANGE"};
    const d0=D.observedDensity.min+db.lo*D.observedDensity.step,d1=D.observedDensity.min+db.hi*D.observedDensity.step;
    const t0=D.temperature.min+tb.lo*D.temperature.step,t1=D.temperature.min+tb.hi*D.temperature.step;
    const coords=[[d0,t0],[d0,t1],[d1,t0],[d1,t1]],q=coords.map(([x,y])=>cell(x,y));
    if(q.some(v=>v===null))return {ok:false,reason:"MISSING_SOURCE_CELLS",missing:coords.filter((_,i)=>q[i]===null)};
    const a=q[0]+(q[1]-q[0])*tb.f,b=q[2]+(q[3]-q[2])*tb.f;
    return {ok:true,value:a+(b-a)*db.f,method:db.lo===db.hi&&tb.lo===tb.hi?"DIRECT":"BILINEAR"};
  }
  function reverse(corrected,t){
    if(!Number.isFinite(corrected))return {ok:false,reason:"INVALID_INPUT"};
    const rows=[];
    for(let i=0;i<D.observedDensity.count;i++){
      const d=D.observedDensity.min+i*D.observedDensity.step,r=forward(d,t);
      rows.push(r.ok?{d,value:r.value}:null);
    }
    let missing=false;
    for(let i=0;i<rows.length-1;i++){
      const a=rows[i],b=rows[i+1];
      if(!a||!b){missing=true;continue;}
      if(corrected>=Math.min(a.value,b.value)-1e-9&&corrected<=Math.max(a.value,b.value)+1e-9){
        if(Math.abs(b.value-a.value)<1e-12)return {ok:false,reason:"AMBIGUOUS_INVERSE"};
        return {ok:true,value:a.d+(corrected-a.value)*(b.d-a.d)/(b.value-a.value),method:"LINEAR_INVERSE"};
      }
    }
    return missing?{ok:false,reason:"MISSING_SOURCE_CELLS"}:{ok:false,reason:"NO_INVERSE_IN_RANGE"};
  }
  function validate(){
    const errors=[];
    for(const [k,v] of Object.entries(D.cells)){
      const [d,t]=k.split("|").map(Number);
      if(!Number.isFinite(d)||!Number.isFinite(t)||!Number.isFinite(v)||
        !bracket(d,D.observedDensity.min,D.observedDensity.step,D.observedDensity.count)||
        !bracket(t,D.temperature.min,D.temperature.step,D.temperature.count))errors.push(k);
    }
    return {ok:errors.length===0,verifiedCellCount:Object.keys(D.cells).length,errors};
  }
  window.Density53B={forward,reverse,validate,metadata:D.metadata};
})();