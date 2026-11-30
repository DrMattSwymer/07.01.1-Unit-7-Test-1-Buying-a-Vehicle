'use strict';
// Bundled pdf-lib creates real text and embedded images without network requests.
async function imageForPDF(data){
 const base64Bytes=s=>Uint8Array.from(atob(s.split(',')[1]),c=>c.charCodeAt(0));
 if(data.startsWith('data:image/png;'))return {bytes:base64Bytes(data),kind:'png'};
 if(data.startsWith('data:image/jpeg;'))return {bytes:base64Bytes(data),kind:'jpg'};
 const img=new Image();img.src=data;await img.decode();
 const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);
 return {bytes:base64Bytes(c.toDataURL('image/jpeg',.86)),kind:'jpg'};
}
async function exportPDF(){
 if(pending().length)throw Error('Complete the checklist first.');
 if(typeof PDFLib==='undefined')throw Error('The PDF file is missing. Check that the vendor folder was uploaded.');
 const {PDFDocument,StandardFonts,rgb}=PDFLib,doc=await PDFDocument.create();
 const regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
 const ink=rgb(.09,.18,.22),teal=rgb(0,.42,.40),muted=rgb(.32,.41,.42),W=595.28,H=841.89,M=48,width=W-2*M;
 let page,y,encodedFallback=false;
 function safe(text){return [...String(text??'')].map(ch=>{try{regular.encodeText(ch);return ch}catch{encodedFallback=true;return '[U+'+ch.codePointAt(0).toString(16).toUpperCase()+']'}}).join('')}
 function wrap(text,font,size){const result=[];for(const paragraph of safe(text).replace(/\r/g,'').split('\n')){let row='';for(const word of paragraph.split(/\s+/).filter(Boolean)){if(font.widthOfTextAtSize(word,size)>width){if(row){result.push(row);row=''}let chunk='';for(const ch of word){if(font.widthOfTextAtSize(chunk+ch,size)>width){result.push(chunk);chunk=''}chunk+=ch}row=chunk;}else if(row&&font.widthOfTextAtSize(row+' '+word,size)>width){result.push(row);row=word}else row+=(row?' ':'')+word;}result.push(row)}return result}
 function newPage(){page=doc.addPage([W,H]);y=H-88;page.drawText('BUYING A VEHICLE / STUDENT REPORT',{x:M,y:H-42,font:bold,size:10,color:teal});page.drawLine({start:{x:M,y:H-53},end:{x:W-M,y:H-53},thickness:1,color:teal});}
 function ensure(height){if(y-height<62)newPage()}
 function text(value,size=11,font=regular,color=ink){const rows=wrap(value,font,size);for(const row of rows){ensure(size*1.45);page.drawText(row,{x:M,y,font,size,color});y-=size*1.45}y-=8;}
 function response(label,answer,checked=false){const rows=wrap(label,bold,11);ensure(rows.length*16+42);text(label,11,bold);text(answer,11);if(checked)text('Checked correct',9,regular,teal);y-=4;}
 async function picture(data,caption){const imgData=await imageForPDF(data),img=imgData.kind==='png'?await doc.embedPng(imgData.bytes):await doc.embedJpg(imgData.bytes),scale=Math.min(width/img.width,240/img.height),w=img.width*scale,h=img.height*scale;ensure(h+42);page.drawImage(img,{x:M,y:y-h,width:w,height:h});y-=h+15;text(caption,9,regular,muted);}
 newPage();text(CONFIG.title,20,bold);text('Student: '+value('name'));text('Class / period: '+value('period'));text('Completed: '+new Date().toLocaleDateString());text('Required responses complete. Numerical and conceptual answers checked. Written explanations are for teacher review.',10,regular,muted);
 for(let step=0;step<8;step++){
  if(step>0)newPage();text(`${step+1}. ${titles[step]}`,17,bold);
  if(step===1)text(`Used-car savings scenario: monthly take-home pay ${money(state.scenario.income)}; save 10% monthly. Used-car two-year depreciation ${state.scenario.dep}%.`);
  if(step===3)text('Start saving at Year 0. First purchase at Year 2. Replacement budgets at Years 4, 6, and 8. The entire budget is spent on the Year 4 and Year 6 vehicles.',10);
  if(step===5){const t=loan();text(`Vehicle price ${money(t.p)}; ${rate()}% APR; 60 months. Monthly payment ${money(t.m)}; total paid ${money(t.total)}; interest ${money(t.interest)}.`);}
  if(step===6){text(`New-car two-year depreciation: ${state.scenario.newDep}%.`);text(`Comparison vehicle: ${money(state.scenario.labPrice)}. Original APR ${state.scenario.labAPR}%, 60 months. Other offers: APR +3 points, APR -3 points, 84 months, and 36 months.`);for(const n of [60,84]){const e=equityData(n);text(`Selling the selected new car after 24 payments: ${n}-month loan at ${e.a}% APR. Vehicle value ${money(e.worth)}; remaining loan balance ${money(e.balance)}.`)}text(`Upside-down example: $30,000 financed at 9% for 84 months. After 24 payments: vehicle value $19,500; remaining balance ${money(remainingBalance(30000,9,84,24))}.`);}
  for(const f of Object.values(fields).filter(f=>f.step===step&&required(f.id))){let answer=value(f.id);if(f.type==='math')answer=num(f.id).toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2});if(f.id==='favorite')answer=`Vehicle ${value(f.id)}: ${CONFIG.gallery[Number(value(f.id))-1]}`;response(f.label,answer,!!maths[f.id]);}
  if(step===2)await picture(state.images.u,'Used vehicle listing image');if(step===4)await picture(state.images.n,'New vehicle listing image');
 }
 text('Scenario assumptions: transportation is available while saving; income and savings stay constant; savings interest, inflation, ownership costs, taxes, and fees are excluded. Vehicle depreciation is a simplified two-year assumption.',9,regular,muted);
 if(encodedFallback)text('Characters unsupported by the standard PDF font are represented by their Unicode code, such as [U+1F600].',9,regular,muted);
 doc.getPages().forEach((p,i)=>{p.drawText(safe(`${value('name')} | ${value('period')}`),{x:M,y:30,font:regular,size:8,color:muted,maxWidth:400});p.drawText(`${i+1} / ${doc.getPageCount()}`,{x:W-M-35,y:30,font:regular,size:8,color:muted})});
 doc.setTitle(CONFIG.title);doc.setAuthor(value('name'));const bytes=await doc.save();download(new Blob([bytes],{type:'application/pdf'}),`Buying-a-Vehicle-${value('name').replace(/[^a-z0-9_-]/gi,'-')}.pdf`);return bytes;
}
