// ปุ่ม "โหลดแอพลงเครื่อง" สำหรับเว็บ K.C.S (ไม่แสดงเมื่อเปิดเป็นแอพอยู่แล้ว)
(function(){
  if(window.claude) return;
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if(standalone) return;
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var inApp = /FBAN|FBAV|Line\/|Instagram|TikTok|musical_ly/i.test(ua);
  var deferred = null;

  var css = document.createElement("style");
  css.textContent =
    "#kInst{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom));z-index:60;width:min(528px,calc(100% - 24px));" +
    "display:flex;align-items:center;gap:10px;background:#16191c;color:#fff;border-radius:18px;padding:10px 10px 10px 12px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:500 14px/1.35 'IBM Plex Sans Thai',system-ui,sans-serif}" +
    "#kInst img{width:40px;height:40px;border-radius:10px;flex:none}#kInst .m{flex:1;min-width:0}#kInst b{display:block;font-size:15px}#kInst small{color:#b8bec4;font-size:12.5px}" +
    "#kInst .go{border:0;background:#e2560d;color:#fff;font:600 14px inherit;font-family:inherit;border-radius:12px;min-height:40px;padding:0 14px;flex:none}" +
    "#kInst .x{border:0;background:none;color:#9aa1a8;font-size:20px;width:32px;height:40px;flex:none}" +
    "body:has(#p-chat.on) #kInst{display:none}" +
    "#kHow{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}" +
    "#kHow .s{background:#fff;color:#15181b;width:min(560px,100%);border-radius:22px 22px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));font:400 15.5px/1.6 'IBM Plex Sans Thai',system-ui,sans-serif}" +
    "#kHow h3{margin:0 0 10px;font:600 19px Kanit,'IBM Plex Sans Thai',sans-serif}#kHow ol{margin:0 0 14px;padding-left:22px}#kHow li{margin:6px 0}" +
    "#kHow .ok{width:100%;border:0;background:#e2560d;color:#fff;font:600 16px inherit;font-family:inherit;border-radius:14px;min-height:48px}";
  document.head.appendChild(css);

  function how(){
    var steps = inApp
      ? "<li>แตะปุ่ม <b>⋯</b> หรือ <b>⋮</b> มุมบนขวา</li><li>เลือก <b>เปิดในเบราว์เซอร์</b> (Safari หรือ Chrome)</li><li>แล้วกด <b>โหลดแอพ</b> อีกครั้ง</li>"
      : ios
      ? "<li>แตะปุ่ม <b>แชร์</b> (สี่เหลี่ยมมีลูกศรชี้ขึ้น) ด้านล่างหรือด้านบนของ Safari</li><li>เลื่อนลง เลือก <b>เพิ่มไปยังหน้าจอโฮม</b></li><li>กด <b>เพิ่ม</b> ไอคอน KCS จะอยู่บนหน้าจอเหมือนแอพ</li>"
      : "<li>แตะปุ่ม <b>⋮</b> มุมบนขวาของ Chrome</li><li>เลือก <b>ติดตั้งแอป</b> หรือ <b>เพิ่มลงในหน้าจอหลัก</b></li><li>กด <b>ติดตั้ง</b> ไอคอน KCS จะอยู่บนหน้าจอเหมือนแอพ</li>";
    var d = document.createElement("div"); d.id = "kHow";
    d.innerHTML = '<div class="s" role="dialog" aria-label="วิธีโหลดแอพ"><h3>โหลดแอพ K.C.S ลงเครื่อง</h3><ol>' + steps + '</ol><button class="ok">เข้าใจแล้ว</button></div>';
    d.onclick = function(e){ if(e.target === d || e.target.className === "ok") d.remove(); };
    document.body.appendChild(d);
  }

  function bar(){
    if(document.getElementById("kInst")) return;
    try{ if(+localStorage.getItem("kcs:instX") > Date.now()) return; }catch(e){}
    var b = document.createElement("div"); b.id = "kInst";
    b.innerHTML = '<img src="icon-192.png" alt=""><div class="m"><b>โหลดแอพ K.C.S ลงเครื่อง</b><small>เปิดได้ทันทีจากหน้าจอมือถือ ไม่ต้องจำเว็บ</small></div><button class="go">โหลดแอพ</button><button class="x" aria-label="ปิด">×</button>';
    b.querySelector(".go").onclick = function(){
      if(deferred){ deferred.prompt(); deferred.userChoice.then(function(r){ if(r.outcome === "accepted") b.remove(); deferred = null; }); }
      else how();
    };
    b.querySelector(".x").onclick = function(){ b.remove(); try{ localStorage.setItem("kcs:instX", Date.now() + 3*864e5); }catch(e){} };
    document.body.appendChild(b);
  }

  window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); deferred = e; bar(); });
  window.addEventListener("appinstalled", function(){ var b = document.getElementById("kInst"); if(b) b.remove(); });
  // iPhone ไม่มีปุ่มติดตั้งอัตโนมัติ จึงแสดงแถบพร้อมวิธีทำ; มือถืออื่นแสดงหลังรอสักครู่
  setTimeout(bar, ios ? 4000 : 6000);
  window.kcsInstall = function(){ if(deferred) deferred.prompt(); else how(); };
})();
