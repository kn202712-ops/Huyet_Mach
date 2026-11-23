/* Nạp ảnh & âm thanh từ thư mục assets/ (file thật trên web).
   Đổi ảnh/nhạc: thay file trong assets/ rồi tăng ASSET_VER (vd '1' -> '2'). */
const ASSET_BASE='assets/';
const ASSET_VER='1';
function probe(url){return new Promise(res=>{const x=new XMLHttpRequest();x.open('HEAD',url);x.onload=()=>res(x.status>=200&&x.status<300);x.onerror=()=>res(false);x.send()})}
async function loadStatic(){
  const jobs=[];
  // Chế độ khóa (LOCK=true trong index.html): file trên web luôn thắng, bỏ qua bản lưu trong máy
  const add=(key,path)=>jobs.push(probe(ASSET_BASE+path+'?v='+ASSET_VER).then(ok=>{if(ok&&((typeof LOCK!=='undefined'&&LOCK)||!U[key]))U[key]=ASSET_BASE+path+'?v='+ASSET_VER}));
  ['jpg','png','webp'].forEach(e=>{add('img:bg','bg.'+e);add('img:back','back.'+e)});
  CH.forEach(c=>{
    ['png','jpg','webp'].forEach(e=>add('img:char:'+c.id,'char/'+c.id+'.'+e));
    ['mp3','ogg','m4a'].forEach(e=>add('voice:'+c.id,'voice/'+c.id+'.'+e));
  });
  QUE.forEach(c=>['png','jpg','webp'].forEach(e=>add('img:que:'+c.id,'que/'+c.id+'.'+e)));
  ['bgm','bgm2','cl1','cl2','cl3','red','yellow','green','phase','click','flip'].forEach(k=>
    ['mp3','ogg','m4a'].forEach(e=>add('snd:'+k,'snd/'+k+'.'+e)));
  await Promise.all(jobs);
}
