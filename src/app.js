(() => {
 const $=id=>document.getElementById(id);
 let mode="forward",lang="vi";
 const words={
  vi:{title:"Tra cứu tỷ trọng",intro:"Tra cứu theo dữ liệu Table 53B gốc.",lookup:"Thông tin tra cứu",choose:"Chọn chiều tra cứu theo thông số đang có.",forward:"Tra thuận",reverse:"Tra ngược",search:"Tra cứu Table 53B",observed:"1. Tỷ trọng quan sát (Observed Density)",corrected:"1. Tỷ trọng đã hiệu chỉnh về 15°C",tempLabel:"2. Nhiệt độ quan sát (°C)",result:"KẾT QUẢ HIỆU CHỈNH VỀ 15°C",reverseResult:"KẾT QUẢ TỶ TRỌNG QUAN SÁT",dataTitle:"Phạm vi bảng gốc",source:"Nguồn dữ liệu",out:"Thông số nằm ngoài phạm vi Table 53B.",missing:"Chưa có đủ ô dữ liệu gốc đã xác minh để tính kết quả này.",inverse:"Không tìm thấy giá trị ngược trong phạm vi bảng.",notice:"Dữ liệu số hóa đang được đối chiếu với bốn trang gốc. Chưa bật tính toán nghiệp vụ khi dữ liệu chưa được xác minh đầy đủ."},
  en:{title:"Density lookup",intro:"Look up values using original Table 53B data.",lookup:"Lookup details",choose:"Choose the lookup direction based on the available value.",forward:"Forward lookup",reverse:"Reverse lookup",search:"Look up Table 53B",observed:"1. Observed Density",corrected:"1. Corrected Density at 15°C",tempLabel:"2. Observed temperature (°C)",result:"DENSITY CORRECTED TO 15°C",reverseResult:"OBSERVED DENSITY RESULT",dataTitle:"Original table range",source:"Data source",out:"Input is outside the Table 53B range.",missing:"Verified source cells are missing for this calculation.",inverse:"No inverse value was found in the table range.",notice:"Digitized values are being checked against the four original pages. Operational calculation remains blocked until source data is fully verified."}
 };
 function draw(){
  const w=words[lang];
  document.documentElement.lang=lang;$("language").textContent=lang==="vi"?"EN":"VI";
  document.querySelectorAll("[data-i]").forEach(e=>{const k=e.dataset.i;if(w[k])e.textContent=w[k]});
  $("densityLabel").textContent=mode==="forward"?w.observed:w.corrected;
  $("forward").classList.toggle("active",mode==="forward");$("reverse").classList.toggle("active",mode==="reverse");
  $("notice").textContent=w.notice;
 }
 function lookup(){
  const d=Number($("density").value),t=Number($("temp").value);
  if(!Number.isFinite(d)||!Number.isFinite(t)){alert(lang==="vi"?"Vui lòng nhập số hợp lệ.":"Enter valid numbers.");return;}
  const r=mode==="forward"?Density53B.forward(d,t):Density53B.reverse(d,t);
  if(!r.ok){const w=words[lang];alert(r.reason==="OUT_OF_RANGE"?w.out:r.reason==="NO_INVERSE_IN_RANGE"?w.inverse:w.missing);return;}
  $("resultLabel").textContent=words[lang][mode==="forward"?"result":"reverseResult"];
  $("value").textContent=r.value.toFixed(1);$("detail").textContent=r.method;
  $("result").classList.add("show");
 }
 $("forward").onclick=()=>{mode="forward";draw();};
 $("reverse").onclick=()=>{mode="reverse";draw();};
 $("search").onclick=lookup;
 $("language").onclick=()=>{lang=lang==="vi"?"en":"vi";draw();};
 draw();
})();