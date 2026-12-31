// Шифрування записів. Випадковий ключ шифрує дані (AES-GCM 256), а сам він загорнутий двічі:
// кодом людини й запасним кодом (PBKDF2-SHA256, 600 000 повторів). Коди нікуди не зберігаються.
const Vault=(()=>{
const sub=globalThis.crypto?.subtle,te=new TextEncoder(),td=new TextDecoder(),ITER=600000,ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const b64=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const kek=async(code,salt,it)=>sub.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:raw(salt),iterations:it},await sub.importKey('raw',te.encode(code),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['wrapKey','unwrapKey']);
const plain=c=>c.normalize('NFKC').trim(),spare=c=>c.toUpperCase().replace(/[^A-Z0-9]/g,'');
const wrap=async(dk,code)=>{const s=b64(rnd(16)),i=rnd(12);return{s,i:b64(i),w:b64(await sub.wrapKey('raw',dk,await kek(code,s,ITER),{name:'AES-GCM',iv:i}))}};
const unwrap=async(x,it,code)=>sub.unwrapKey('raw',raw(x.w),await kek(code,x.s,it),{name:'AES-GCM',iv:raw(x.i)},{name:'AES-GCM'},true,['encrypt','decrypt']);
return{
 ok:!!sub,
 fresh:()=>sub.generateKey({name:'AES-GCM',length:256},true,['encrypt','decrypt']),
 // 20 знаків по 5 біт = 100 біт випадковості
 spare:()=>[...rnd(20)].map((x,i)=>(i&&i%5===0?'-':'')+ABC[x&31]).join(''),
 lock:async(dk,code,sp,kid)=>({kid:kid||b64(rnd(9)).replace(/\W/g,'x'),it:ITER,a:await wrap(dk,plain(code)),b:await wrap(dk,spare(sp))}),
 // пробує код, а потім запасний; null, якщо не підійшов жоден
 open:async(k,code)=>{for(const[x,c]of[[k.a,plain(code)],[k.b,spare(code)]])if(c)try{return await unwrap(x,k.it,c)}catch{}return null},
 seal:async(dk,v,name)=>{const i=rnd(12);return{i:b64(i),e:b64(await sub.encrypt({name:'AES-GCM',iv:i,additionalData:te.encode(name)},dk,te.encode(JSON.stringify(v))))}},
 read:async(dk,x,name)=>JSON.parse(td.decode(await sub.decrypt({name:'AES-GCM',iv:raw(x.i),additionalData:te.encode(name)},dk,raw(x.e))))
}})();
