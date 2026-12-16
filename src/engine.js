/* DENSITY 53B calculation engine. Only verified source cells are eligible. */
(() => {
  const D=window.TABLE53B;
  const key=(d,t)=>`${Number(d).toFixed(1)}|${Number(t).toFixed(2)}`;
  const cell=(d,t)=>Object.prototype.hasOwnProperty.call(D.cells,key(d,t))?D.cells[key(d,t)]:null;
  const bracket=(x,min,step,count)=>{
    const p=(x-min)/step;
    if(!Number.isFinite(p)||p < -1e-8||p > count-1+1e-8)return null;
    const nearest=Math.round(p);
    if(Math.abs(p-nearest)<1e-8)return {lo:nearest,hi:nearest,f:0};
    const lo=Math.floor(p),hi=lo+1;
    return {lo,hi,f:p-lo};
  };
  function forward(d,t){
    const db=bracket(d,D.observedDensity.min,D.observedDensity.step,D.observedDensity.count);
    const tb=bracket(t,D.temperature.min,D.temperature.step,D.temperature.count);
    if(!db||!tb)return {ok:false,reason:"OUT_OF_RANGE"};
    const ds=[...new Set([db.lo,db.hi])].map(i=>D.observedDensity.min+i*D.observedDensity.step);
    const ts=[...new Set([tb.lo,tb.hi])].map(i=>D.temperature.min+i*D.temperature.step);
    const coords=ds.flatMap(x=>ts.map(y=>[x,y]));
    const values=coords.map(([x,y])=>cell(x,y));
    if(values.some(v=>v===null))return {ok:false,reason:"MISSING_SOURCE_CELLS",missing:coords.filter((_,i)=>values[i]===null)};
    const at=(di,ti)=>cell(D.observedDensity.min+di*D.observedDensity.step,D.temperature.min+ti*D.temperature.step);
    const v00=at(db.lo,tb.lo);
    if(db.lo===db.hi&&tb.lo===tb.hi)return {ok:true,value:v00,method:"DIRECT"};
    if(db.lo===db.hi)return {ok:true,value:v00+(at(db.lo,tb.hi)-v00)*tb.f,method:"LINEAR_TEMPERATURE"};
    if(tb.lo===tb.hi)return {ok:true,value:v00+(at(db.hi,tb.lo)-v00)*db.f,method:"LINEAR_DENSITY"};
    const v01=at(db.lo,tb.hi),v10=at(db.hi,tb.lo),v11=at(db.hi,tb.hi);
    const a=v00+(v01-v00)*tb.f,b=v10+(v11-v10)*tb.f;
    return {ok:true,value:a+(b-a)*db.f,method:"BILINEAR"};
  }
  function reverse(corrected,t){
    if(!Number.isFinite(corrected))return {ok:false,reason:"INVALID_INPUT"};
    const rows=[];
    for(let i=0;i<D.observedDensity.count;i++){
      const d=D.observedDensity.min+i*D.observedDensity.step,r=forward(d,t);
      rows.push(r.ok?{d,value:r.value}:null);
    }
    let missing=[];
    for(let i=0;i<rows.length-1;i++){
      const a=rows[i],b=rows[i+1];
      if(!a||!b){missing.push(i);continue;}
      if(corrected>=Math.min(a.value,b.value)-1e-9&&corrected<=Math.max(a.value,b.value)+1e-9){
        if(Math.abs(b.value-a.value)<1e-12)return {ok:false,reason:"AMBIGUOUS_INVERSE"};
        return {ok:true,value:a.d+(corrected-a.value)*(b.d-a.d)/(b.value-a.value),method:"LINEAR_INVERSE"};
      }
    }
    return missing.length?{ok:false,reason:"MISSING_SOURCE_CELLS"}:{ok:false,reason:"NO_INVERSE_IN_RANGE"};
  }
  function validate(){
    const errors=[];
    for(const [k,v] of Object.entries(D.cells)){
      const [d,t]=k.split("|").map(Number);
      if(!Number.isFinite(d)||!Number.isFinite(t)||!Number.isFinite(v)||
        !bracket(d,D.observedDensity.min,D.observedDensity.step,D.observedDensity.count)||
        !bracket(t,D.temperature.min,D.temperature.step,D.temperature.count))errors.push(k);
    }
    return {ok:errors.length===0,verifiedCellCount:Object.keys(D.cells).length,expectedCellCount:D.observedDensity.count*D.temperature.count,errors};
  }
  window.Density53B={forward,reverse,validate,metadata:D.metadata};
})();