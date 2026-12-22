// เก็บหน้าแอปไว้ให้เปิดได้ตอนเน็ตไม่ดี: ดึงของใหม่จากเน็ตก่อน ถ้าไม่ได้ค่อยใช้ของที่เก็บไว้
// เปลี่ยนเลขเวอร์ชันนี้ทุกครั้งที่ปรับ sw.js เพื่อให้เครื่องลบแคชเก่าทิ้ง
const V="kcs-app-v2";
const SHELL=["./","index.html","data/site.json","manifest.webmanifest","icon-192.png","icon-512.png"];
const OFFLINE='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui,sans-serif;background:#16191c;color:#f5f5f5;padding:24px;line-height:1.6"><h2>ยังเปิดหน้านี้ไม่ได้</h2><p>ไม่มีอินเทอร์เน็ต และยังไม่มีข้อมูลที่เก็บไว้ในเครื่อง กรุณาเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่ครับ</p><p><a href="./" style="color:#e2560d">ลองอีกครั้ง</a></p>';

self.addEventListener("install",e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}));
});

self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys()) if(k!==V) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  e.respondWith((async()=>{
    try{
      const r=await fetch(e.request);
      if(r.ok){ const c=await caches.open(V); c.put(e.request,r.clone()) }
      return r;
    }catch(err){
      const hit=(await caches.match(e.request))||(e.request.mode==="navigate"?await caches.match("index.html"):undefined);
      if(hit) return hit;
      if(e.request.mode==="navigate") return new Response(OFFLINE,{status:503,headers:{"Content-Type":"text/html;charset=utf-8"}});
      return new Response("",{status:504});
    }
  })());
});
