// tiny Supabase REST helper (no library)
window.DB = (function(){
  const C = window.QUIZ_CFG;
  const H = () => ({ apikey:C.SUPABASE_ANON, Authorization:"Bearer "+C.SUPABASE_ANON, "Content-Type":"application/json" });
  const u = p => C.SUPABASE_URL.replace(/\/$/,"") + "/rest/v1/" + p;
  return {
    ok: () => C.SUPABASE_URL.startsWith("http"),
    async get(p){ const r = await fetch(u(p),{headers:H()}); if(!r.ok) throw new Error(await r.text()); return r.json(); },
    async post(t,body,upsert){ const h=H(); h.Prefer = upsert==="ignore" ? "resolution=ignore-duplicates,return=minimal" : upsert ? "resolution=merge-duplicates,return=minimal" : "return=minimal";
      const r = await fetch(u(t),{method:"POST",headers:h,body:JSON.stringify(body)}); if(!r.ok) throw new Error(await r.text()); },
    async del(p){ const r = await fetch(u(p),{method:"DELETE",headers:H()}); if(!r.ok) throw new Error(await r.text()); }
  };
})();
