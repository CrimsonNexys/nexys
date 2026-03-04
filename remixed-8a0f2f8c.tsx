import { useState, useRef } from "react";

const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:#03020a; --bg2:#07050f; --bg3:#0d0a1a;
      --purple:#9b4dff; --purpleD:#5a1aaa; --purpleGlow:rgba(155,77,255,0.35);
      --gold:#f0c040; --goldD:#8a6a10; --goldGlow:rgba(240,192,64,0.3);
      --cyan:#00e5ff; --red:#ff3a3a; --green:#3aff7a; --orange:#ff8c00;
      --text:#ddd4f0; --muted:#6a5a8a; --border:#2a1a4a;
    }
    body { background:var(--bg); }
    @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
    @keyframes flicker { 0%,100%{opacity:1} 92%,94%{opacity:0.7} }
    @keyframes data-scroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
    @keyframes border-pulse { 0%,100%{box-shadow:0 0 8px var(--purpleGlow)} 50%{box-shadow:0 0 20px var(--purpleGlow)} }
    @keyframes boot-in { 0%{opacity:0;transform:translateY(8px)} 100%{opacity:1;transform:translateY(0)} }
    @keyframes login-glow { 0%,100%{box-shadow:0 0 40px rgba(155,77,255,0.2)} 50%{box-shadow:0 0 80px rgba(155,77,255,0.4)} }
    @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
    @keyframes gold-shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
    @keyframes threat-pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }

    .nex-app { font-family:'Rajdhani',sans-serif; background:var(--bg); min-height:100vh; color:var(--text); overflow-x:hidden; position:relative; }
    .nex-app::before { content:''; position:fixed; inset:0; background-image:linear-gradient(rgba(155,77,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(155,77,255,0.04) 1px,transparent 1px); background-size:40px 40px; pointer-events:none; z-index:0; }
    .scanline { position:fixed; top:0; left:0; right:0; height:120px; background:linear-gradient(transparent,rgba(155,77,255,0.035),transparent); animation:scanline 8s linear infinite; pointer-events:none; z-index:1; }
    .login-wrap { position:fixed; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; background:var(--bg); z-index:200; overflow-y:auto; padding:20px 0; }
    .login-bg { position:fixed; inset:0; background:radial-gradient(ellipse at 50% 40%, rgba(155,77,255,0.12) 0%, transparent 60%); pointer-events:none; }
    .login-box { position:relative; width:420px; max-width:95vw; background:linear-gradient(135deg,#0d0a1e,#07050f); border:1px solid var(--purple); padding:36px; animation:login-glow 4s ease-in-out infinite; clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px)); }
    .login-box::before { content:''; position:absolute; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,var(--purple),var(--gold),var(--purple),transparent); }
    .login-logo { text-align:center; margin-bottom:28px; }
    .login-hex { width:70px; height:70px; margin:0 auto 14px; display:flex; align-items:center; justify-content:center; font-size:30px; clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); background:linear-gradient(135deg,#1a0a2a,#0a0316); border:1px solid var(--purple); box-shadow:0 0 30px rgba(155,77,255,0.5); animation:border-pulse 3s ease-in-out infinite; }
    .login-title { font-family:'Orbitron',monospace; font-size:20px; font-weight:900; color:var(--gold); letter-spacing:4px; background:linear-gradient(90deg,#f0c040,#ffffff,#f0c040,#c09010,#f0c040); background-size:200% auto; -webkit-background-clip:text; -webkit-text-fill-color:transparent; animation:gold-shimmer 4s linear infinite; }
    .login-sub { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); letter-spacing:3px; margin-top:6px; }
    .login-divider { height:1px; background:linear-gradient(90deg,transparent,var(--purpleD),transparent); margin:0 0 24px; }
    .login-field { margin-bottom:16px; }
    .login-label { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:2px; color:var(--muted); display:block; margin-bottom:6px; }
    .login-input { width:100%; background:rgba(0,0,0,0.5); border:1px solid var(--border); padding:10px 14px; color:var(--text); font-family:'Share Tech Mono',monospace; font-size:13px; letter-spacing:1px; outline:none; transition:border-color 0.2s; clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); }
    .login-input:focus { border-color:var(--purple); box-shadow:0 0 15px rgba(155,77,255,0.2); }
    .login-btn { width:100%; padding:12px; font-family:'Orbitron',monospace; font-size:12px; font-weight:700; letter-spacing:3px; cursor:pointer; border:1px solid var(--purpleD); background:linear-gradient(135deg,rgba(155,77,255,0.15),rgba(155,77,255,0.05)); color:var(--purple); transition:all 0.2s; clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); margin-top:8px; }
    .login-btn:hover { background:linear-gradient(135deg,rgba(155,77,255,0.3),rgba(155,77,255,0.1)); color:#c8aaff; }
    .login-error { font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--red); text-align:center; padding:8px; border:1px solid rgba(255,58,58,0.3); background:rgba(255,58,58,0.06); margin-top:10px; animation:shake 0.4s ease; }
    .login-role-badge { display:inline-block; font-family:'Share Tech Mono',monospace; font-size:9px; padding:1px 7px; border:1px solid; letter-spacing:1px; clip-path:polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px); }
    .role-admin    { border-color:rgba(240,192,64,0.5);  color:var(--gold);   background:rgba(240,192,64,0.08); }
    .role-officer  { border-color:rgba(155,77,255,0.4);  color:var(--purple); background:rgba(155,77,255,0.06); }
    .role-doctrina { border-color:rgba(255,140,0,0.45);  color:var(--orange); background:rgba(255,140,0,0.07); }
    .role-nco      { border-color:rgba(0,229,255,0.4);   color:var(--cyan);   background:rgba(0,229,255,0.06); }
    .role-enlisted { border-color:rgba(58,255,122,0.4);  color:#3aff7a;       background:rgba(58,255,122,0.06); }
    .role-recruit  { border-color:var(--border);          color:var(--muted);  }
    .nex-header { position:relative; z-index:10; background:linear-gradient(180deg,#0a0318 0%,#07050f 100%); border-bottom:1px solid var(--purpleD); padding:0 28px; display:flex; align-items:center; gap:20px; box-shadow:0 4px 40px rgba(155,77,255,0.2); animation:flicker 8s infinite; }
    .nex-header::after { content:''; position:absolute; bottom:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,var(--purple),var(--gold),var(--purple),transparent); }
    .nex-logo { display:flex; align-items:center; gap:16px; padding:18px 0; }
    .nex-logo-icon { width:52px; height:52px; border:1px solid var(--purple); display:flex; align-items:center; justify-content:center; font-size:24px; clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); background:linear-gradient(135deg,var(--bg3),#1a0a2a); box-shadow:0 0 20px var(--purpleGlow); animation:border-pulse 3s ease-in-out infinite; }
    .nex-title { font-family:'Orbitron',monospace; font-size:18px; font-weight:900; color:var(--gold); letter-spacing:4px; text-shadow:0 0 20px var(--goldGlow); }
    .nex-subtitle { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); letter-spacing:3px; margin-top:2px; }
    .nex-ticker { flex:1; overflow:hidden; height:40px; display:flex; align-items:center; border-left:1px solid var(--border); padding-left:20px; margin-left:8px; }
    .nex-ticker-inner { display:flex; gap:60px; white-space:nowrap; animation:data-scroll 30s linear infinite; font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--muted); }
    .nex-ticker-inner span { color:var(--purple); }
    .nex-stats { display:flex; gap:10px; padding:0 4px; flex-shrink:0; }
    .nex-stat { display:flex; flex-direction:column; align-items:center; padding:8px 12px; border:1px solid var(--border); background:rgba(155,77,255,0.05); clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); }
    .nex-stat-val { font-family:'Orbitron',monospace; font-size:16px; font-weight:700; color:var(--gold); }
    .nex-stat-lbl { font-size:9px; color:var(--muted); letter-spacing:2px; text-transform:uppercase; margin-top:2px; }
    .user-chip { display:flex; align-items:center; gap:8px; padding:6px 12px; border:1px solid; clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px)); cursor:pointer; font-family:'Share Tech Mono',monospace; font-size:11px; transition:all 0.2s; }
    .user-chip:hover { filter:brightness(1.3); }
    .nex-tabs { position:relative; z-index:10; display:flex; background:#05030d; border-bottom:1px solid var(--border); padding:0 28px; gap:4px; overflow-x:auto; }
    .nex-tab { padding:14px 20px; cursor:pointer; background:none; border:none; font-family:'Orbitron',monospace; font-size:10px; font-weight:600; letter-spacing:2px; text-transform:uppercase; color:var(--muted); white-space:nowrap; position:relative; transition:color 0.2s; }
    .nex-tab:hover { color:var(--text); }
    .nex-tab.active { color:var(--gold); }
    .nex-tab.active::after { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,var(--gold),transparent); box-shadow:0 0 10px var(--goldGlow); }
    .nex-tab::before { content:attr(data-num); position:absolute; top:6px; right:8px; font-size:8px; color:var(--purpleD); font-family:'Share Tech Mono',monospace; }
    .nex-body { position:relative; z-index:5; padding:28px; }
    .nex-panel { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid var(--border); margin-bottom:16px; overflow:hidden; position:relative; animation:boot-in 0.3s ease both; }
    .nex-panel::before { content:''; position:absolute; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,var(--purpleD),transparent); }
    .nex-panel::after { content:''; position:absolute; bottom:0; right:0; width:12px; height:12px; border-bottom:1px solid var(--purpleD); border-right:1px solid var(--purpleD); }
    .nex-panel-hdr { padding:10px 18px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border); }
    .nex-hdr-label { font-family:'Orbitron',monospace; font-size:11px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--text); display:flex; align-items:center; gap:10px; }
    .nex-hdr-label::before { content:''; width:3px; height:16px; background:var(--purple); box-shadow:0 0 8px var(--purpleGlow); display:inline-block; }
    .nex-hdr-badge { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); }
    .nex-row { display:flex; align-items:center; gap:14px; padding:10px 18px; border-top:1px solid rgba(42,26,74,0.5); transition:background 0.15s; }
    .nex-row:hover { background:rgba(155,77,255,0.04); }
    .nex-row.dark { background:rgba(10,5,20,0.5); }
    .nex-code { font-family:'Share Tech Mono',monospace; font-size:11px; font-weight:700; padding:3px 8px; min-width:52px; text-align:center; background:rgba(155,77,255,0.1); border:1px solid; color:var(--gold); clip-path:polygon(0 0,calc(100% - 4px) 0,100% 4px,100% 100%,4px 100%,0 calc(100% - 4px)); }
    .nex-rank-name { font-size:15px; font-weight:600; flex:1; }
    .nex-rank-note { font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--muted); }
    .nex-templ-group { margin:12px 18px 16px; border:1px solid rgba(155,77,255,0.4); overflow:hidden; }
    .nex-templ-group-hdr { background:linear-gradient(90deg,rgba(155,77,255,0.2),rgba(155,77,255,0.05)); padding:8px 14px; display:flex; align-items:center; gap:10px; border-bottom:1px solid rgba(155,77,255,0.3); font-family:'Orbitron',monospace; font-size:10px; font-weight:700; letter-spacing:2px; color:var(--purple); }
    .nex-legion-card { border-left:3px solid; background:linear-gradient(135deg,var(--bg3),var(--bg2)); border-top:1px solid var(--border); border-right:1px solid var(--border); border-bottom:1px solid var(--border); margin-bottom:16px; overflow:hidden; }
    .nex-legion-hdr { padding:20px 24px; }
    .nex-legion-title { font-family:'Orbitron',monospace; font-size:20px; font-weight:900; letter-spacing:3px; color:var(--text); }
    .nex-legion-tag { font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:2px; margin-top:4px; }
    .nex-legion-desc { font-size:13px; color:#8a8090; line-height:1.7; margin-top:10px; }
    .nex-legion-count { font-family:'Orbitron',monospace; font-size:22px; font-weight:900; padding:6px 14px; border:1px solid; background:rgba(0,0,0,0.3); clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px); }
    .nex-branches { padding:0 24px 20px; }
    .nex-branch-grid { display:flex; gap:12px; flex-wrap:wrap; margin-top:12px; }
    .nex-branch { flex:1; min-width:180px; padding:14px 18px; border:1px solid; position:relative; overflow:hidden; }
    .nex-branch::before { content:''; position:absolute; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,currentColor,transparent); opacity:0.4; }
    .nex-branch-name { font-family:'Orbitron',monospace; font-size:13px; font-weight:700; letter-spacing:2px; }
    .nex-branch-abbr { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); }
    .nex-branch-desc { font-size:12px; color:#6a6070; margin-top:8px; line-height:1.5; }
    .nex-subnav { display:flex; gap:8px; margin-bottom:24px; flex-wrap:wrap; }
    .nex-pill { padding:7px 16px; cursor:pointer; font-family:'Orbitron',monospace; font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; border:1px solid; background:transparent; transition:all 0.2s; white-space:nowrap; clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px)); }
    .nex-filters { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:20px; }
    .nex-filter { padding:4px 10px; cursor:pointer; font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:1px; border:1px solid var(--border); background:transparent; color:var(--muted); transition:all 0.15s; }
    .nex-filter:hover { border-color:var(--purpleD); color:var(--text); }
    .nex-filter.active { background:rgba(155,77,255,0.15); border-color:var(--purple); color:var(--purple); }
    .nex-member { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid var(--border); margin-bottom:10px; padding:16px 18px; position:relative; overflow:hidden; transition:border-color 0.2s; }
    .nex-member:hover { border-color:var(--purpleD); }
    .nex-member.knight { border-color:rgba(155,77,255,0.3); background:linear-gradient(135deg,#0e0a1e,#0a0616); }
    .nex-member::after { content:''; position:absolute; top:0; right:0; width:0; height:0; border-style:solid; border-width:0 16px 16px 0; border-color:transparent var(--border) transparent transparent; }
    .nex-member-top { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap; }
    .nex-member-id { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:6px; }
    .nex-member-name { font-family:'Orbitron',monospace; font-size:15px; font-weight:700; letter-spacing:1px; }
    .nex-member-sl { font-family:'Share Tech Mono',monospace; font-size:12px; color:var(--muted); }
    .nex-member-rank { font-size:13px; font-weight:500; margin-bottom:8px; }
    .nex-badge-row { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px; }
    .nex-badge { font-family:'Share Tech Mono',monospace; font-size:10px; padding:2px 8px; border:1px solid; letter-spacing:1px; clip-path:polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px); }
    .nex-award { background:rgba(0,229,255,0.08); border-color:rgba(0,229,255,0.3); color:var(--cyan); }
    .nex-knight-award { background:rgba(155,77,255,0.1); border-color:rgba(155,77,255,0.4); color:var(--purple); }
    .nex-btn-row { display:flex; gap:6px; flex-wrap:wrap; }
    .nex-btn { padding:6px 14px; cursor:pointer; font-family:'Orbitron',monospace; font-size:9px; font-weight:700; letter-spacing:1px; border:1px solid; background:transparent; transition:all 0.15s; clip-path:polygon(0 0,calc(100% - 5px) 0,100% 5px,100% 100%,5px 100%,0 calc(100% - 5px)); }
    .nex-btn:hover { filter:brightness(1.4); }
    .nex-btn-up    { border-color:rgba(0,229,255,0.4);  color:var(--cyan);   } .nex-btn-up:hover    { background:rgba(0,229,255,0.1); }
    .nex-btn-dn    { border-color:var(--border);         color:var(--muted);  } .nex-btn-dn:hover    { background:rgba(255,255,255,0.04); }
    .nex-btn-edit  { border-color:var(--purpleD);        color:var(--purple); } .nex-btn-edit:hover  { background:rgba(155,77,255,0.1); }
    .nex-btn-knight{ border-color:rgba(155,77,255,0.6);  color:#c8aaff;       } .nex-btn-knight:hover{ background:rgba(155,77,255,0.15); }
    .nex-btn-del   { border-color:rgba(200,30,30,0.4);   color:#ff6666;       } .nex-btn-del:hover   { background:rgba(200,30,30,0.1); }
    .nex-btn-gold  { border-color:var(--goldD);          color:var(--gold);   } .nex-btn-gold:hover  { background:rgba(240,192,64,0.1); }
    .nex-btn-primary{border-color:var(--purpleD);        color:var(--purple); } .nex-btn-primary:hover{background:rgba(155,77,255,0.1); }
    .nex-btn-red   { border-color:rgba(255,58,58,0.5);   color:var(--red);    } .nex-btn-red:hover   { background:rgba(255,58,58,0.1); }
    .nex-btn-green { border-color:rgba(58,255,122,0.4);  color:var(--green);  } .nex-btn-green:hover { background:rgba(58,255,122,0.08); }
    .nex-btn-orange{ border-color:rgba(255,140,0,0.5);   color:var(--orange); } .nex-btn-orange:hover{ background:rgba(255,140,0,0.1); }
    .nex-btn-cyan  { border-color:rgba(0,229,255,0.4);   color:var(--cyan);   } .nex-btn-cyan:hover  { background:rgba(0,229,255,0.08); }
    .nex-search-row { display:flex; gap:10px; margin-bottom:14px; }
    .nex-input { background:rgba(0,0,0,0.4); border:1px solid var(--border); padding:9px 14px; color:var(--text); font-family:'Rajdhani',sans-serif; font-size:14px; width:100%; clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); outline:none; transition:border-color 0.2s; }
    .nex-input:focus { border-color:var(--purple); box-shadow:0 0 10px rgba(155,77,255,0.15); }
    select.nex-input { cursor:pointer; } select.nex-input option { background:#0d0a1a; }
    textarea.nex-input { resize:vertical; min-height:72px; font-family:'Rajdhani',sans-serif; }
    .nex-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.85); z-index:100; display:flex; align-items:center; justify-content:center; backdrop-filter:blur(4px); }
    .nex-modal { background:linear-gradient(135deg,#0d0a1e,#07050f); border:1px solid var(--purple); padding:28px; width:600px; max-width:95vw; max-height:90vh; overflow-y:auto; position:relative; box-shadow:0 0 60px rgba(155,77,255,0.3); clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px)); }
    .nex-modal::before { content:''; position:absolute; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,var(--purple),var(--gold),var(--purple),transparent); }
    .nex-modal-title { font-family:'Orbitron',monospace; font-size:14px; font-weight:900; letter-spacing:4px; margin-bottom:20px; text-transform:uppercase; display:flex; align-items:center; gap:10px; }
    .nex-modal-title::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,var(--purpleD),transparent); }
    .nex-field { margin-bottom:14px; }
    .nex-label { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:var(--muted); display:block; margin-bottom:6px; }
    .nex-divider { height:1px; background:linear-gradient(90deg,transparent,var(--purpleD),transparent); margin:16px 0; }
    .nex-check-row { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid rgba(42,26,74,0.4); cursor:pointer; font-size:13px; }
    input[type=checkbox] { accent-color:var(--purple); }
    .nex-award-card { border:1px solid var(--border); padding:16px; margin-bottom:10px; display:flex; gap:14px; align-items:flex-start; background:linear-gradient(135deg,var(--bg3),var(--bg2)); transition:border-color 0.2s; }
    .nex-award-card:hover { border-color:var(--purpleD); }
    .nex-award-icon { width:46px; height:46px; display:flex; align-items:center; justify-content:center; font-size:18px; border:1px solid; flex-shrink:0; clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
    .nex-award-name { font-family:'Orbitron',monospace; font-size:13px; font-weight:700; letter-spacing:1px; margin-bottom:4px; }
    .nex-award-meta { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:6px; }
    .nex-tag { font-family:'Share Tech Mono',monospace; font-size:10px; padding:1px 7px; border:1px solid var(--border); color:var(--muted); letter-spacing:1px; }
    .nex-award-desc { font-size:12px; color:#6a6080; line-height:1.5; }
    .nex-section-label { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:3px; text-transform:uppercase; color:rgba(90,26,170,0.8); padding:12px 0 8px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:8px; }
    .nex-section-label::before { content:'//'; color:var(--purpleD); }
    .nex-empty { color:#2a1a4a; text-align:center; margin-top:48px; font-family:'Share Tech Mono',monospace; font-size:13px; letter-spacing:2px; }
    .nex-notes { font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--muted); padding:4px 0; }
    .nex-hud-line { display:flex; align-items:center; gap:8px; margin-bottom:24px; }
    .nex-hud-line span { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); letter-spacing:2px; white-space:nowrap; }
    .nex-hud-line::before,.nex-hud-line::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,var(--border),transparent); }
    .nex-hud-line::after { background:linear-gradient(270deg,var(--border),transparent); }
    /* MULTI PICKER */
    .multi-picker { border:1px solid var(--border); max-height:160px; overflow-y:auto; background:rgba(0,0,0,0.3); }
    .multi-picker-row { display:flex; align-items:center; gap:10px; padding:7px 12px; border-bottom:1px solid rgba(42,26,74,0.3); cursor:pointer; transition:background 0.12s; }
    .multi-picker-row:last-child { border-bottom:none; }
    .multi-picker-row:hover { background:rgba(155,77,255,0.06); }
    .multi-picker-row.sel { background:rgba(155,77,255,0.1); }
    /* THREAT */
    .threat-panel { border:1px solid; padding:20px 24px; margin-bottom:20px; position:relative; overflow:hidden; }
    .threat-panel::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,currentColor,transparent); opacity:0.7; }
    .threat-btns { display:flex; gap:10px; margin-top:14px; flex-wrap:wrap; }
    .threat-btn { flex:1; min-width:100px; padding:12px 10px; font-family:'Orbitron',monospace; font-size:11px; font-weight:700; letter-spacing:2px; cursor:pointer; border:1px solid; background:transparent; transition:all 0.2s; clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px)); text-align:center; }
    .threat-btn:hover { filter:brightness(1.3); }
    .threat-ticker { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:3px; margin-top:6px; animation:threat-pulse 2s ease-in-out infinite; }
    /* OPS */
    .ops-stat-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:12px; margin-bottom:24px; }
    .ops-stat-card { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid var(--border); padding:16px 20px; position:relative; clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px)); overflow:hidden; }
    .ops-stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; }
    .ops-stat-card.s-total::before   { background:linear-gradient(90deg,transparent,var(--gold),transparent); }
    .ops-stat-card.s-done::before    { background:linear-gradient(90deg,transparent,var(--green),transparent); }
    .ops-stat-card.s-pending::before { background:linear-gradient(90deg,transparent,var(--cyan),transparent); }
    .ops-stat-card.s-soldiers::before{ background:linear-gradient(90deg,transparent,var(--purple),transparent); }
    .ops-stat-card.s-recon::before   { background:linear-gradient(90deg,transparent,#ff8c00,transparent); }
    .ops-stat-val { font-family:'Orbitron',monospace; font-size:32px; font-weight:900; }
    .ops-stat-lbl { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:3px; color:var(--muted); margin-top:4px; }
    .ops-card { border:1px solid var(--border); margin-bottom:14px; overflow:hidden; transition:box-shadow 0.2s; background:linear-gradient(135deg,var(--bg3),var(--bg2)); position:relative; }
    .ops-card::before { content:''; position:absolute; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,var(--purpleD),transparent); }
    .ops-card::after { content:''; position:absolute; bottom:0; right:0; width:12px; height:12px; border-bottom:1px solid var(--border); border-right:1px solid var(--border); }
    .ops-card:hover { box-shadow:0 0 20px rgba(155,77,255,0.1); border-color:var(--purpleD); }
    .ops-hdr { padding:14px 18px; display:flex; align-items:flex-start; gap:14px; border-bottom:1px solid rgba(42,26,74,0.5); }
    .ops-body { padding:14px 18px; }
    .ops-footer { padding:10px 18px; border-top:1px solid rgba(42,26,74,0.4); display:flex; gap:6px; flex-wrap:wrap; background:rgba(0,0,0,0.25); }
    .ops-mission-id { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); letter-spacing:2px; margin-bottom:4px; }
    .ops-name { font-family:'Orbitron',monospace; font-size:16px; font-weight:700; letter-spacing:2px; }
    .ops-meta-row { display:flex; gap:20px; flex-wrap:wrap; margin-bottom:10px; }
    .ops-meta-item { display:flex; flex-direction:column; gap:2px; }
    .ops-meta-lbl { font-family:'Share Tech Mono',monospace; font-size:9px; color:var(--muted); letter-spacing:2px; text-transform:uppercase; }
    .ops-meta-val { font-family:'Share Tech Mono',monospace; font-size:12px; }
    .ops-objective { font-size:13px; color:#8a8090; line-height:1.6; margin-bottom:10px; }
    .ops-outcome { font-family:'Share Tech Mono',monospace; font-size:11px; padding:8px 12px; border-left:2px solid var(--purpleD); margin-top:8px; background:rgba(155,77,255,0.04); color:#c0b0e0; }
    .ops-soldiers-grid { display:flex; gap:6px; flex-wrap:wrap; margin-top:8px; }
    .ops-soldier-chip { font-family:'Share Tech Mono',monospace; font-size:10px; padding:3px 10px; border:1px solid rgba(155,77,255,0.3); color:#c8aaff; background:rgba(155,77,255,0.07); clip-path:polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px); }
    .soldier-picker { border:1px solid var(--border); max-height:200px; overflow-y:auto; background:rgba(0,0,0,0.3); }
    .soldier-picker-row { display:flex; align-items:center; gap:10px; padding:7px 12px; border-bottom:1px solid rgba(42,26,74,0.3); cursor:pointer; transition:background 0.12s; font-size:13px; }
    .soldier-picker-row:last-child { border-bottom:none; }
    .soldier-picker-row:hover { background:rgba(155,77,255,0.06); }
    .soldier-picker-row.selected { background:rgba(155,77,255,0.1); }
    /* RECON */
    .recon-card { border:1px solid; margin-bottom:14px; overflow:hidden; background:linear-gradient(135deg,var(--bg3),var(--bg2)); position:relative; transition:box-shadow 0.2s; }
    .recon-card::before { content:''; position:absolute; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,#ff8c0088,transparent); }
    .recon-card:hover { box-shadow:0 0 18px rgba(255,140,0,0.12); }
    .recon-threat-badge { font-family:'Share Tech Mono',monospace; font-size:10px; padding:2px 10px; border:1px solid; letter-spacing:1px; clip-path:polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px); }
    .rt-Low      { color:#3aff7a; border-color:rgba(58,255,122,0.4);  background:rgba(58,255,122,0.06); }
    .rt-Medium   { color:#f0c040; border-color:rgba(240,192,64,0.4);  background:rgba(240,192,64,0.06); }
    .rt-High     { color:#ff8c00; border-color:rgba(255,140,0,0.45);  background:rgba(255,140,0,0.07); }
    .rt-Critical { color:#ff3a3a; border-color:rgba(255,58,58,0.5);   background:rgba(255,58,58,0.08); }
    .rs-FILED     { color:#3aff7a; border-color:rgba(58,255,122,0.4);  background:rgba(58,255,122,0.06); }
    .rs-PENDING   { color:#f0c040; border-color:rgba(240,192,64,0.4);  background:rgba(240,192,64,0.06); }
    .rs-CLASSIFIED{ color:#9b4dff; border-color:rgba(155,77,255,0.4);  background:rgba(155,77,255,0.08); }
    /* DB ADMIN */
    .db-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:12px; margin-bottom:28px; }
    .db-stat { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid; padding:18px 20px; clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px)); position:relative; overflow:hidden; }
    .db-stat::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,currentColor,transparent); opacity:0.5; }
    .db-stat-num { font-family:'Orbitron',monospace; font-size:36px; font-weight:900; }
    .db-stat-lbl { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:3px; color:var(--muted); margin-top:4px; }
    .db-section { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid var(--border); margin-bottom:16px; overflow:hidden; }
    .db-section-hdr { padding:12px 18px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; background:rgba(0,0,0,0.2); }
    .db-section-title { font-family:'Orbitron',monospace; font-size:11px; font-weight:700; letter-spacing:3px; }
    .db-table { width:100%; border-collapse:collapse; }
    .db-table th { font-family:'Share Tech Mono',monospace; font-size:9px; letter-spacing:2px; color:var(--muted); padding:8px 14px; text-align:left; border-bottom:1px solid var(--border); background:rgba(0,0,0,0.3); text-transform:uppercase; }
    .db-table td { padding:8px 14px; border-bottom:1px solid rgba(42,26,74,0.3); font-family:'Share Tech Mono',monospace; font-size:11px; color:var(--text); vertical-align:top; }
    .db-table tr:hover td { background:rgba(155,77,255,0.03); }
    .db-table tr:last-child td { border-bottom:none; }
    .db-log { font-family:'Share Tech Mono',monospace; font-size:11px; padding:10px 16px; border-bottom:1px solid rgba(42,26,74,0.3); display:flex; gap:12px; }
    .db-log:last-child { border-bottom:none; }
    .db-log-time { color:var(--muted); font-size:10px; white-space:nowrap; }
    .db-log-actor { color:var(--purple); }
    .db-confirm-box { background:rgba(255,58,58,0.06); border:1px solid rgba(255,58,58,0.3); padding:16px; margin-top:10px; }
    .db-confirm-title { font-family:'Orbitron',monospace; font-size:12px; font-weight:700; letter-spacing:2px; color:var(--red); margin-bottom:8px; }
    .db-confirm-msg { font-size:13px; color:#aa8080; margin-bottom:14px; line-height:1.6; }
    /* TRAINING & BAN */
    .report-card { border:1px solid; margin-bottom:12px; overflow:hidden; background:linear-gradient(135deg,var(--bg3),var(--bg2)); }
    .report-card:hover { box-shadow:0 0 16px rgba(155,77,255,0.1); }
    .report-hdr { padding:12px 18px; display:flex; align-items:center; gap:12px; border-bottom:1px solid rgba(42,26,74,0.4); }
    .report-body { padding:14px 18px; font-size:13px; color:#8a8090; line-height:1.6; }
    .report-footer { padding:8px 18px; border-top:1px solid rgba(42,26,74,0.3); display:flex; gap:6px; flex-wrap:wrap; background:rgba(0,0,0,0.2); }
    .report-id { font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--muted); letter-spacing:2px; }
    .report-title { font-family:'Orbitron',monospace; font-size:14px; font-weight:700; letter-spacing:1px; }
    .r-PASS   { color:var(--green); border-color:rgba(58,255,122,0.4);  background:rgba(58,255,122,0.06); }
    .r-FAIL   { color:var(--red);   border-color:rgba(255,58,58,0.4);   background:rgba(255,58,58,0.06); }
    .r-PENDING{ color:var(--gold);  border-color:rgba(240,192,64,0.4);  background:rgba(240,192,64,0.06); }
    .b-ACTIVE  { color:var(--red);   border-color:rgba(255,58,58,0.5);   background:rgba(255,58,58,0.07); }
    .b-LIFTED  { color:var(--green); border-color:rgba(58,255,122,0.35); background:rgba(58,255,122,0.05); }
    .b-APPEALED{ color:var(--gold);  border-color:rgba(240,192,64,0.4);  background:rgba(240,192,64,0.06); }
    /* COMMAND */
    .cmd-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:14px; margin-bottom:28px; }
    .cmd-card { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid; padding:20px; position:relative; overflow:hidden; clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px)); }
    .cmd-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,currentColor,transparent); opacity:0.6; }
    .cmd-card-val { font-family:'Orbitron',monospace; font-size:38px; font-weight:900; line-height:1; }
    .cmd-card-lbl { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:3px; color:var(--muted); margin-top:6px; }
    .cmd-card-sub { font-family:'Share Tech Mono',monospace; font-size:10px; margin-top:4px; }
    .cmd-section { background:linear-gradient(135deg,var(--bg3),var(--bg2)); border:1px solid var(--border); margin-bottom:16px; }
    .cmd-section-hdr { padding:12px 18px; border-bottom:1px solid var(--border); font-family:'Orbitron',monospace; font-size:11px; font-weight:700; letter-spacing:3px; display:flex; align-items:center; gap:10px; background:rgba(0,0,0,0.2); }
    .cmd-section-hdr::before { content:''; width:3px; height:14px; background:currentColor; opacity:0.6; display:inline-block; }
    .cmd-row { display:flex; align-items:center; gap:12px; padding:10px 18px; border-bottom:1px solid rgba(42,26,74,0.3); font-size:13px; }
    .cmd-row:last-child { border-bottom:none; }
    .cmd-unit-bar { height:6px; flex:1; background:rgba(42,26,74,0.5); position:relative; overflow:hidden; }
    .cmd-unit-fill { height:100%; transition:width 0.6s ease; }
    .cmd-readiness { font-family:'Orbitron',monospace; font-size:11px; font-weight:700; min-width:36px; text-align:right; }
    .cmd-alert { padding:10px 18px; border-left:3px solid; font-family:'Share Tech Mono',monospace; font-size:11px; margin-bottom:8px; display:flex; align-items:center; gap:10px; }
  `}</style>
);

/* ─── STATIC DATA ─── */
const USERS=[
  {id:1,username:"admin",    password:"admin123", role:"admin",    display:"Emperias Admin",  slName:"",             badge:"role-admin",    badgeTxt:"ADMIN"},
  {id:2,username:"officer",  password:"legionx1", role:"officer",  display:"Officer Valen",   slName:"ValenResident",badge:"role-officer",  badgeTxt:"OFFICER"},
  {id:3,username:"doctrina", password:"drill123", role:"doctrina", display:"DI Kestrix",      slName:"KestrixRes",   badge:"role-doctrina", badgeTxt:"DOCTRINA"},
  {id:4,username:"nco",      password:"nco12345", role:"nco",      display:"Sergeant Krix",   slName:"KrixResident", badge:"role-nco",      badgeTxt:"NCO"},
  {id:5,username:"enlisted", password:"enlist1",  role:"enlisted", display:"Legionarius Dax", slName:"DaxResident",  badge:"role-enlisted", badgeTxt:"ENLISTED"},
  {id:6,username:"recruit",  password:"recruit1", role:"recruit",  display:"Recruit User",    slName:"",             badge:"role-recruit",  badgeTxt:"RECRUIT"},
];
const LEGIONS=[
  {id:"terrestrialis",name:"Terrestrialis",icon:"🛡️",color:"#3aaa5a",tagline:"LAND DOMINANCE",description:"The main ground force of the Nexyium Order.",branches:[{id:"peditatus",name:"Peditatus",abbr:"Inf.",icon:"⚔️",color:"#2a7a3a",description:"Elite infantry."},{id:"machinari",name:"Machinari",abbr:"Mech.",icon:"⚙️",color:"#4a7a2a",description:"Mechanized division."}]},
  {id:"aeronautica",name:"Aeronáutica",icon:"✈️",color:"#2a5aaa",tagline:"AIR & SPACE SUPREMACY",description:"Leads aerial and space warfare.",branches:[{id:"aerarii",name:"Aerarii",abbr:"Air",icon:"🌤️",color:"#1a4a9a",description:"Aerial combat force."},{id:"navalis",name:"Navalis",abbr:"Fleet",icon:"🚀",color:"#1a2a7a",description:"Space fleet."}]},
];
const DIVISIONS=[
  {id:"magister_militum",name:"Magister Militum",icon:"📜",color:"#aa7a1a",tagline:"OFFICER CORPS",description:"Top military leaders.",subUnits:[]},
  {id:"doctrina_div",name:"Doctrina",icon:"🎓",color:"#ff8c00",tagline:"TRAINING DIVISION",description:"Prepares soldiers and officers.",subUnits:[]},
  {id:"infrastructura",name:"Infrastructura",icon:"🏛️",color:"#7a4a2a",tagline:"SUPPORT SERVICES",description:"Central support hub.",subUnits:[
    {id:"arbites",name:"Arbites",abbr:"Military Police",icon:"⚖️",color:"#6a2a1a",description:"Military Police."},
    {id:"artificium",name:"Artificium",abbr:"R&D",icon:"🔬",color:"#1a3a5a",description:"Research & Development."},
    {id:"judicator",name:"Judicator",abbr:"JAG",icon:"📋",color:"#3a2a5a",description:"Military Justice."},
    {id:"diplomatia",name:"Diplomatia",abbr:"Diplomats",icon:"🕊️",color:"#1a5a4a",description:"Diplomatic corps."},
  ]},
];
const SPECIAL_OPS={id:"templarii_div",name:"Templarii",icon:"⚜️",color:"#9b4dff",tagline:"EMPERIAS' GUARD",description:"Elite guard of His Emperias."};
const ALL_BRANCHES=[...LEGIONS.flatMap(l=>l.branches.map(b=>({...b,parentId:l.id,parentName:l.name}))), ...DIVISIONS.flatMap(d=>d.subUnits.map(u=>({...u,parentId:d.id,parentName:d.name})))];
const TIERS=[
  {name:"Recruit Tier",color:"#8a7a4a",ranks:[{id:"REC",code:"REC",title:"Recruit",note:"On Application Accept"},{id:"CDT",code:"CDT",title:"Cadet",note:""}]},
  {name:"Legionare Tier",color:"#3aaa5a",ranks:[{id:"L1",code:"L-1",title:"Legionarius",note:"After Combat Training"},{id:"L2",code:"L-2",title:"Adeptus",note:"Can Choose Legion"},{id:"L3",code:"L-3",title:"Vindex",note:"Can Choose Branch"}]},
  {name:"Senior Legionare Tier",color:"#2a6a9a",ranks:[{id:"L4",code:"L-4",title:"Scolaris",note:""},{id:"L5",code:"L-5",title:"Exactor",note:""},{id:"L6",code:"L-6",title:"Custos",note:""},{id:"WO1",code:"WO-1",title:"Signifer",note:""},{id:"WO2",code:"WO-2",title:"Exarchus",note:""}]},
  {name:"Officer Tier",color:"#9a3a6a",ranks:[{id:"O1",code:"O-1",title:"Novitiatus",note:""},{id:"O2",code:"O-2",title:"Centurio",note:""},{id:"O3",code:"O-3",title:"Consular",note:""},{id:"O4",code:"O-4",title:"Primiars",note:""}]},
  {name:"Command Tier",color:"#c09020",ranks:[{id:"C1",code:"C-1",title:"Imperiora",note:""},{id:"E1",code:"E-1",title:"Emperias",note:""}]},
  {name:"Templarii — Emperias' Guard",color:"#9b4dff",isTemplarii:true,ranks:[{id:"K0",code:"K-0",title:"Squire",note:"Initiate"},{id:"K1",code:"K-1",title:"Knight",note:""},{id:"K2",code:"K-2",title:"Master Knight",note:""},{id:"K3",code:"K-3",title:"Knight Captain",note:""},{id:"K4",code:"K-4",title:"Knight Commander",note:""}]},
];
const DEFAULT_AWARDS=[
  {id:1,name:"Combat Excellence Medal",abbr:"CEM",description:"Outstanding performance in combat.",tier:"All"},
  {id:2,name:"Legion Service Ribbon",abbr:"LSR",description:"30+ days of active service.",tier:"Legionare Tier"},
  {id:3,name:"Meritorious Service Award",abbr:"MSA",description:"Exceptional contributions.",tier:"All"},
  {id:4,name:"Command Commendation",abbr:"CC",description:"Issued by Command Tier.",tier:"Officer Tier"},
  {id:5,name:"Cross of the Templarii",abbr:"CXT",description:"Sacred honour for valor.",tier:"Templarii — Emperias' Guard"},
  {id:6,name:"Seal of the Holy Order",abbr:"SHO",description:"Most distinguished Knights only.",tier:"Templarii — Emperias' Guard"},
  {id:7,name:"Doctrina Excellence Award",abbr:"DEA",description:"Exceptional training and instruction record.",tier:"All"},
];
// Members now use legionIds[], divisionIds[], branchIds[] arrays
const DEFAULT_MEMBERS=[
  {id:1,name:"Example Member",slName:"ExampleResident",rankId:"L3",legionIds:["terrestrialis"],divisionIds:[],branchIds:["peditatus"],awards:[1],joinDate:"2025-01-01",notes:""},
  {id:2,name:"DI Kestrix",slName:"KestrixRes",rankId:"O1",legionIds:[],divisionIds:["doctrina_div"],branchIds:[],awards:[7],joinDate:"2024-06-10",notes:"Head Drill Instructor"},
];
const BLANK_MEMBER={name:"",slName:"",rankId:"REC",legionIds:[],divisionIds:[],branchIds:[],awards:[],joinDate:"",notes:""};
const BLANK_OP={missionId:"",name:"",date:"",theater:"",commandingOfficer:"",soldiers:[],objective:"",outcome:"",notes:""};
const DEFAULT_OPS=[
  {id:1,missionId:"OP-0001",name:"Operation Iron Veil",date:"2025-03-14",theater:"Northern Sectors",commandingOfficer:"Centurio Valen",soldiers:["Example Member"],objective:"Secure the northern perimeter fortifications.",outcome:"Objective secured. All hostile positions neutralized.",notes:""},
  {id:2,missionId:"OP-0002",name:"Operation Black Horizon",date:"2026-01-20",theater:"Orbital Zone Epsilon",commandingOfficer:"Consular Darix",soldiers:[],objective:"Establish orbital dominance over Zone Epsilon.",outcome:"",notes:"Templarii detachment assigned."},
  {id:3,missionId:"OP-0003",name:"Operation Silent Accord",date:"2026-03-01",theater:"Diplomatic Corridor 9",commandingOfficer:"Consular Mira",soldiers:[],objective:"Facilitate ceasefire negotiations.",outcome:"",notes:""},
];
const BLANK_RECON={opId:"",date:"",submittedBy:"",sector:"",findings:"",threatAssessment:"Medium",recommendations:"",status:"PENDING",classification:"STANDARD"};
const DEFAULT_RECON=[
  {id:1,reportId:"RCN-0001",opId:"OP-0001",date:"2025-03-13",submittedBy:"Legionarius Dax",sector:"Northern Perimeter — Grid 7-Alpha",findings:"Three enemy fortifications observed. Estimated 40 hostiles. Two heavy weapon emplacements at grid markers 7-7-A and 7-9-C.",threatAssessment:"High",recommendations:"Recommend aerial suppression prior to ground assault. Approach from south-west to avoid ambush corridors.",status:"FILED",classification:"STANDARD"},
  {id:2,reportId:"RCN-0002",opId:"OP-0002",date:"2026-01-18",submittedBy:"Signifer Rael",sector:"Orbital Zone Epsilon — Station Deck 4",findings:"Hostile orbital platform detected. Anti-air grid active. Fleet movements indicate incoming reinforcement within 72 hours.",threatAssessment:"Critical",recommendations:"Immediate fleet deployment required. Window closing rapidly.",status:"CLASSIFIED",classification:"CLASSIFIED"},
];
const TRAINING_TYPES=["Basic Combat Training","Advanced Combat Training","Officer Candidate Training","Drill Instructor Certification","Legion Specialization","NCO Leadership Course","Branch Qualification","Weapons Proficiency","Tactical Operations Course"];
const DEFAULT_TRAINING=[
  {id:1,reportId:"TR-0001",traineeName:"Example Member",diName:"DI Kestrix",type:"Basic Combat Training",date:"2025-01-15",result:"PASS",duration:"3 hours",notes:"Excellent performance across all drills.",signedBy:"Officer Valen"},
  {id:2,reportId:"TR-0002",traineeName:"Recruit Alpha",diName:"",type:"Basic Combat Training",date:"2026-02-10",result:"FAIL",duration:"2 hours",notes:"Failed obstacle course. Recommend remedial training.",signedBy:"DI Kestrix"},
];
const BAN_REASONS=["Disorderly Conduct","Insubordination","Griefing","Exploit Abuse","Cheating / Hacking","Harassment","AWOL (Extended Absence)","Impersonation","Breach of Imperial Law","Other"];
const DEFAULT_BANS=[
  {id:1,banId:"BAN-0001",targetName:"Hostile Actor",slName:"HostileRes",reason:"Griefing",banType:"Permanent",status:"ACTIVE",issuedBy:"Officer Valen",date:"2025-12-01",expiry:"",evidence:"Multiple reports of griefing in Legion HQ.",notes:""},
  {id:2,banId:"BAN-0002",targetName:"Former Recruit Z",slName:"ZResident",reason:"AWOL (Extended Absence)",banType:"Temporary",status:"LIFTED",issuedBy:"NCO Krix",date:"2025-09-01",expiry:"2025-11-01",evidence:"30 days without contact.",notes:"Returned and reinstated."},
];
const BLANK_BAN={targetName:"",slName:"",reason:"Disorderly Conduct",banType:"Permanent",status:"ACTIVE",issuedBy:"",date:"",expiry:"",evidence:"",notes:""};
const BLANK_TRAINING={traineeName:"",diName:"",type:"Basic Combat Training",date:"",result:"PENDING",duration:"",notes:"",signedBy:""};
const THREAT_LEVELS={
  Alpha:{color:"#3aff7a",border:"rgba(58,255,122,0.4)",bg:"rgba(58,255,122,0.06)",glow:"rgba(58,255,122,0.2)",label:"ALPHA",desc:"NOMINAL — All clear, standard operations"},
  Beta: {color:"#f0c040",border:"rgba(240,192,64,0.45)",bg:"rgba(240,192,64,0.07)",glow:"rgba(240,192,64,0.25)",label:"BETA",desc:"ELEVATED — Increased vigilance required"},
  Omega:{color:"#ff3a3a",border:"rgba(255,58,58,0.55)",bg:"rgba(255,58,58,0.08)",glow:"rgba(255,58,58,0.3)",label:"OMEGA",desc:"CRITICAL — All units on immediate standby"},
};
const allRanks=TIERS.flatMap(t=>t.ranks);
const getRankById=id=>allRanks.find(r=>r.id===id);
const getTierForRank=id=>TIERS.find(t=>t.ranks.find(r=>r.id===id));
const tierColor=id=>getTierForRank(id)?.color||"#9b4dff";
const isTemplarii=id=>getTierForRank(id)?.isTemplarii||false;
const getLegion=id=>LEGIONS.find(l=>l.id===id);
const getDivision=id=>DIVISIONS.find(d=>d.id===id);
const getBranch=id=>ALL_BRANCHES.find(b=>b.id===id);
const now=()=>new Date().toLocaleTimeString("en-US",{hour12:false});
const ROLE_ORDER=["recruit","enlisted","nco","doctrina","officer","admin"];
const ROLE_COLORS={admin:"var(--gold)",officer:"var(--purple)",doctrina:"var(--orange)",nco:"var(--cyan)",enlisted:"#3aff7a",recruit:"var(--muted)"};
const ROLE_BORDERS={admin:"rgba(240,192,64,0.5)",officer:"rgba(155,77,255,0.4)",doctrina:"rgba(255,140,0,0.45)",nco:"rgba(0,229,255,0.4)",enlisted:"rgba(58,255,122,0.4)",recruit:"var(--border)"};

/* ─── MULTI-PICKER ─── */
function MultiPicker({items,selected,onToggle,accentColor="#9b4dff"}){
  return(<div className="multi-picker">
    {items.map(item=>{const sel=selected.includes(item.id);return(
      <div key={item.id} className={`multi-picker-row${sel?" sel":""}`} onClick={()=>onToggle(item.id)}>
        <input type="checkbox" checked={sel} onChange={()=>{}} style={{flexShrink:0}}/>
        <span style={{fontSize:16}}>{item.icon}</span>
        <span style={{fontFamily:"'Orbitron',monospace",fontSize:11,fontWeight:600,color:sel?accentColor:"var(--text)",flex:1}}>{item.name}</span>
        {item.abbr&&<span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--muted)"}}>[{item.abbr}]</span>}
        {item.color&&<span style={{width:8,height:8,borderRadius:"50%",background:item.color,flexShrink:0}}/>}
      </div>
    );})}
  </div>);
}

/* ─── LOGIN ─── */
function LoginPage({onLogin,users,setUsers}){
  const [mode,setMode]=useState("login");
  const [u,setU]=useState(""); const [p,setP]=useState("");
  const [rD,setRD]=useState(""); const [rU,setRU]=useState(""); const [rP,setRP]=useState(""); const [rP2,setRP2]=useState(""); const [rSL,setRSL]=useState(""); const [rC,setRC]=useState("");
  const IC="1287666";
  const [msg,setMsg]=useState(""); const [mt,setMt]=useState("error"); const [mk,setMk]=useState(0);
  const flash=(t,type="error")=>{setMsg(t);setMt(type);setMk(k=>k+1);};
  const login=()=>{const f=users.find(x=>x.username===u.trim()&&x.password===p);if(f){onLogin(f);}else{flash("ACCESS DENIED — INVALID CREDENTIALS");}};
  const register=()=>{
    if(!rD.trim()||!rU.trim()||!rP||!rSL.trim()) return flash("ALL FIELDS ARE REQUIRED");
    if(rP!==rP2) return flash("ACCESS CODES DO NOT MATCH");
    if(rP.length<6) return flash("ACCESS CODE MUST BE 6+ CHARACTERS");
    if(rC.trim()!==IC) return flash("INVALID INVITE CODE — CONTACT COMMAND");
    if(users.find(x=>x.username===rU.trim())) return flash("IDENTIFIER ALREADY IN USE");
    const nu={id:Date.now(),username:rU.trim(),password:rP,role:"recruit",display:rD.trim(),slName:rSL.trim(),badge:"role-recruit",badgeTxt:"RECRUIT"};
    setUsers(x=>[...x,nu]);flash("ENLISTMENT APPROVED — YOU MAY NOW LOG IN","success");
    setTimeout(()=>setMode("login"),1800);
  };
  const hk=e=>{if(e.key==="Enter"){mode==="login"?login():register();}};
  return(<div className="login-wrap"><div className="login-bg"/><div className="scanline"/>
    <div className="login-box" style={{width:mode==="register"?480:420}}>
      <div className="login-logo"><div className="login-hex">⚜️</div><div className="login-title">THE NEXYIUM ORDER</div><div className="login-sub">{mode==="login"?"IMPERIAL COMMAND DATABASE // SECURE ACCESS":"NEW OPERATIVE REGISTRATION"}</div></div>
      <div style={{display:"flex",gap:0,marginBottom:20,border:"1px solid var(--border)",overflow:"hidden",clipPath:"polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))"}}>
        {[["login","◈ LOGIN"],["register","⚔ ENLIST"]].map(([v,lbl])=>(<button key={v} onClick={()=>{setMode(v);setMsg("");}} style={{flex:1,padding:"9px 0",fontFamily:"'Orbitron',monospace",fontSize:10,fontWeight:700,letterSpacing:2,cursor:"pointer",border:"none",background:mode===v?"linear-gradient(135deg,rgba(155,77,255,0.25),rgba(155,77,255,0.1))":"transparent",color:mode===v?"var(--purple)":"var(--muted)",borderRight:v==="login"?"1px solid var(--border)":"none",transition:"all 0.2s"}}>{lbl}{mode===v&&<span style={{display:"block",height:2,background:"linear-gradient(90deg,transparent,var(--purple),transparent)",marginTop:6}}/>}</button>))}
      </div>
      <div className="login-divider" style={{marginTop:0}}/>
      {mode==="login"&&(<>
        <div className="login-field"><label className="login-label">// USER IDENTIFIER</label><input className="login-input" value={u} onChange={e=>setU(e.target.value)} onKeyDown={hk} placeholder="Enter username..." autoFocus/></div>
        <div className="login-field"><label className="login-label">// ACCESS CODE</label><input className="login-input" type="password" value={p} onChange={e=>setP(e.target.value)} onKeyDown={hk} placeholder="Enter password..."/></div>
        <button className="login-btn" onClick={login}>◈ AUTHENTICATE &amp; ENTER</button>
        {msg&&<div key={mk} className="login-error">⚠ {msg}</div>}
      </>)}
      {mode==="register"&&(<>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
          <div className="login-field"><label className="login-label">// DISPLAY NAME</label><input className="login-input" value={rD} onChange={e=>setRD(e.target.value)} onKeyDown={hk} placeholder="Operative Name" autoFocus/></div>
          <div className="login-field"><label className="login-label">// SL RESIDENT NAME</label><input className="login-input" value={rSL} onChange={e=>setRSL(e.target.value)} onKeyDown={hk} placeholder="YourName Resident"/></div>
        </div>
        <div className="login-field"><label className="login-label">// DESIRED USERNAME</label><input className="login-input" value={rU} onChange={e=>setRU(e.target.value)} onKeyDown={hk} placeholder="Choose a login username"/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
          <div className="login-field"><label className="login-label">// ACCESS CODE</label><input className="login-input" type="password" value={rP} onChange={e=>setRP(e.target.value)} onKeyDown={hk} placeholder="Min. 6 characters"/></div>
          <div className="login-field"><label className="login-label">// CONFIRM CODE</label><input className="login-input" type="password" value={rP2} onChange={e=>setRP2(e.target.value)} onKeyDown={hk} placeholder="Repeat password"/></div>
        </div>
        <div className="login-field"><label className="login-label">// IMPERIAL INVITE CODE</label><input className="login-input" value={rC} onChange={e=>setRC(e.target.value)} onKeyDown={hk} placeholder="Obtain from Command"/></div>
        <button className="login-btn" style={{borderColor:"rgba(58,255,122,0.4)",color:"var(--green)",background:"rgba(58,255,122,0.05)"}} onClick={register}>⚔ SUBMIT ENLISTMENT APPLICATION</button>
        {msg&&<div key={mk} className="login-error" style={mt==="success"?{borderColor:"rgba(58,255,122,0.4)",background:"rgba(58,255,122,0.06)",color:"var(--green)"}:{}}>{mt==="success"?"✓":"⚠"} {msg}</div>}
      </>)}
    </div>
  </div>);
}

/* ─── TRAINING ─── */
function TrainingPage({training,setTraining,auth,addLog,canWrite}){
  const [showForm,setShowForm]=useState(false); const [editRpt,setEditRpt]=useState(null); const [form,setForm]=useState(BLANK_TRAINING); const [filter,setFilter]=useState("ALL");
  const save=()=>{if(!form.traineeName) return;if(editRpt){setTraining(training.map(r=>r.id===editRpt.id?{...form,id:editRpt.id,reportId:editRpt.reportId}:r));addLog(auth.username.toUpperCase(),`Edited training: ${editRpt.reportId}`);setEditRpt(null);}else{const rid="TR-"+String(training.length+1).padStart(4,"0");setTraining([...training,{...form,id:Date.now(),reportId:rid}]);addLog(auth.username.toUpperCase(),`Training ${rid}: ${form.traineeName}`);}setForm(BLANK_TRAINING);setShowForm(false);};
  const del=id=>{setTraining(training.filter(r=>r.id!==id));addLog(auth.username.toUpperCase(),"Deleted training #"+id);};
  const filtered=filter==="ALL"?training:training.filter(r=>r.result===filter);
  const stats={total:training.length,pass:training.filter(r=>r.result==="PASS").length,fail:training.filter(r=>r.result==="FAIL").length,pending:training.filter(r=>r.result==="PENDING").length};
  return(<div>
    <div className="ops-stat-grid">
      <div className="ops-stat-card s-total"><div className="ops-stat-val" style={{color:"var(--gold)"}}>{stats.total}</div><div className="ops-stat-lbl">Total Reports</div></div>
      <div className="ops-stat-card s-done"><div className="ops-stat-val" style={{color:"var(--green)"}}>{stats.pass}</div><div className="ops-stat-lbl">Passed</div></div>
      <div className="ops-stat-card s-soldiers"><div className="ops-stat-val" style={{color:"var(--red)"}}>{stats.fail}</div><div className="ops-stat-lbl">Failed</div></div>
      <div className="ops-stat-card s-pending"><div className="ops-stat-val" style={{color:"var(--gold)"}}>{stats.pending}</div><div className="ops-stat-lbl">Pending</div></div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10}}>
      <div style={{display:"flex",gap:6}}>{["ALL","PASS","FAIL","PENDING"].map(f=><button key={f} className={`nex-filter${filter===f?" active":""}`} style={filter===f?{borderColor:f==="PASS"?"rgba(58,255,122,0.4)":f==="FAIL"?"rgba(255,58,58,0.4)":"rgba(240,192,64,0.4)",color:f==="PASS"?"var(--green)":f==="FAIL"?"var(--red)":"var(--gold)",background:"rgba(0,0,0,0.2)"}:{}} onClick={()=>setFilter(f)}>{f}</button>)}</div>
      {canWrite&&<button className="nex-btn nex-btn-orange" onClick={()=>{setForm(BLANK_TRAINING);setEditRpt(null);setShowForm(true);}}>📋 LOG TRAINING REPORT</button>}
    </div>
    {filtered.length===0&&<div className="nex-empty">// NO TRAINING REPORTS //</div>}
    {filtered.map(r=>(<div key={r.id} className="report-card" style={{borderColor:r.result==="PASS"?"rgba(58,255,122,0.3)":r.result==="FAIL"?"rgba(255,58,58,0.3)":"rgba(240,192,64,0.3)"}}>
      <div className="report-hdr"><div style={{flex:1}}><div className="report-id">{r.reportId}{r.date&&<span style={{marginLeft:12}}>// {r.date}</span>}</div><div className="report-title">{r.traineeName} <span style={{fontSize:12,color:"var(--muted)",fontWeight:400,fontFamily:"'Share Tech Mono',monospace"}}>— {r.type}</span></div></div><span className={`nex-tag ${r.result==="PASS"?"r-PASS":r.result==="FAIL"?"r-FAIL":"r-PENDING"}`}>{r.result}</span></div>
      <div className="report-body"><div style={{display:"flex",gap:24,flexWrap:"wrap",marginBottom:10}}>{[["DI",r.diName||"—","#ff8c00"],["DURATION",r.duration||"—","var(--muted)"],["SIGNED BY",r.signedBy||"—","var(--gold)"]].map(([l,v,c])=>(<div key={l}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--muted)",letterSpacing:2,marginBottom:2}}>{l}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:12,color:c}}>{v}</div></div>))}</div>{r.notes&&<div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#7a7090",borderLeft:"2px solid rgba(255,140,0,0.3)",paddingLeft:10}}>// {r.notes}</div>}</div>
      {canWrite&&<div className="report-footer"><button className="nex-btn nex-btn-edit" onClick={()=>{setForm({...r});setEditRpt(r);setShowForm(true);}}>✏ EDIT</button>{r.result!=="PASS"&&<button className="nex-btn nex-btn-green" onClick={()=>setTraining(training.map(x=>x.id===r.id?{...x,result:"PASS"}:x))}>✓ PASS</button>}{r.result!=="FAIL"&&<button className="nex-btn nex-btn-red" onClick={()=>setTraining(training.map(x=>x.id===r.id?{...x,result:"FAIL"}:x))}>✕ FAIL</button>}{r.result!=="PENDING"&&<button className="nex-btn nex-btn-gold" onClick={()=>setTraining(training.map(x=>x.id===r.id?{...x,result:"PENDING"}:x))}>⏸ PENDING</button>}<button className="nex-btn nex-btn-del" style={{marginLeft:"auto"}} onClick={()=>del(r.id)}>✕ DELETE</button></div>}
    </div>))}
    {showForm&&<div className="nex-overlay" onClick={()=>setShowForm(false)}><div className="nex-modal" onClick={e=>e.stopPropagation()}>
      <div className="nex-modal-title" style={{color:"var(--orange)"}}>{editRpt?"✏ EDIT TRAINING REPORT":"📋 LOG TRAINING REPORT"}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Trainee Name</label><input className="nex-input" value={form.traineeName} onChange={e=>setForm({...form,traineeName:e.target.value})} placeholder="Operative Name"/></div>
        <div className="nex-field"><label className="nex-label">Date</label><input className="nex-input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Drill Instructor</label><input className="nex-input" value={form.diName} onChange={e=>setForm({...form,diName:e.target.value})} placeholder="DI Name"/></div>
        <div className="nex-field"><label className="nex-label">Training Type</label><select className="nex-input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{TRAINING_TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Result</label><select className="nex-input" value={form.result} onChange={e=>setForm({...form,result:e.target.value})}>{["PENDING","PASS","FAIL"].map(r=><option key={r}>{r}</option>)}</select></div>
        <div className="nex-field"><label className="nex-label">Duration</label><input className="nex-input" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} placeholder="e.g. 2 hours"/></div>
      </div>
      <div className="nex-field"><label className="nex-label">Signed By</label><input className="nex-input" value={form.signedBy} onChange={e=>setForm({...form,signedBy:e.target.value})} placeholder="Authorizing Officer"/></div>
      <div className="nex-field"><label className="nex-label">Notes / After-Action</label><textarea className="nex-input" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Performance notes..."/></div>
      <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><button className="nex-btn nex-btn-dn" onClick={()=>setShowForm(false)}>ABORT</button><button className="nex-btn nex-btn-orange" onClick={save}>{editRpt?"SAVE CHANGES":"SUBMIT REPORT"}</button></div>
    </div></div>}
  </div>);
}

/* ─── BANS ─── */
function BanPage({bans,setBans,auth,addLog,canIssue}){
  const [showForm,setShowForm]=useState(false); const [editBan,setEditBan]=useState(null); const [form,setForm]=useState(BLANK_BAN); const [filter,setFilter]=useState("ALL");
  const save=()=>{if(!form.targetName) return;if(editBan){setBans(bans.map(b=>b.id===editBan.id?{...form,id:editBan.id,banId:editBan.banId}:b));addLog(auth.username.toUpperCase(),`Edited ban: ${editBan.banId}`);setEditBan(null);}else{const bid="BAN-"+String(bans.length+1).padStart(4,"0");setBans([...bans,{...form,id:Date.now(),banId:bid,issuedBy:auth.display}]);addLog(auth.username.toUpperCase(),`Issued ${bid}: ${form.targetName}`);}setForm(BLANK_BAN);setShowForm(false);};
  const del=id=>{setBans(bans.filter(b=>b.id!==id));addLog(auth.username.toUpperCase(),"Removed ban #"+id);};
  const setStatus=(id,s)=>{setBans(bans.map(b=>b.id===id?{...b,status:s}:b));};
  const filtered=filter==="ALL"?bans:bans.filter(b=>b.status===filter);
  const stats={total:bans.length,active:bans.filter(b=>b.status==="ACTIVE").length,appealed:bans.filter(b=>b.status==="APPEALED").length,lifted:bans.filter(b=>b.status==="LIFTED").length};
  return(<div>
    <div className="ops-stat-grid">
      <div className="ops-stat-card s-total"><div className="ops-stat-val" style={{color:"var(--gold)"}}>{stats.total}</div><div className="ops-stat-lbl">Total Bans</div></div>
      <div className="ops-stat-card s-soldiers"><div className="ops-stat-val" style={{color:"var(--red)"}}>{stats.active}</div><div className="ops-stat-lbl">Active</div></div>
      <div className="ops-stat-card s-pending"><div className="ops-stat-val" style={{color:"var(--gold)"}}>{stats.appealed}</div><div className="ops-stat-lbl">Appealed</div></div>
      <div className="ops-stat-card s-done"><div className="ops-stat-val" style={{color:"var(--green)"}}>{stats.lifted}</div><div className="ops-stat-lbl">Lifted</div></div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10}}>
      <div style={{display:"flex",gap:6}}>{["ALL","ACTIVE","APPEALED","LIFTED"].map(f=><button key={f} className={`nex-filter${filter===f?" active":""}`} style={filter===f?{borderColor:f==="ACTIVE"?"rgba(255,58,58,0.5)":f==="LIFTED"?"rgba(58,255,122,0.4)":"rgba(240,192,64,0.4)",color:f==="ACTIVE"?"var(--red)":f==="LIFTED"?"var(--green)":"var(--gold)",background:"rgba(0,0,0,0.2)"}:{}} onClick={()=>setFilter(f)}>{f}</button>)}</div>
      {canIssue&&<button className="nex-btn nex-btn-red" onClick={()=>{setForm({...BLANK_BAN,issuedBy:auth.display,date:new Date().toISOString().slice(0,10)});setEditBan(null);setShowForm(true);}}>⛔ ISSUE BAN</button>}
    </div>
    {filtered.length===0&&<div className="nex-empty">// NO BAN RECORDS //</div>}
    {filtered.map(b=>(<div key={b.id} className="report-card" style={{borderColor:b.status==="ACTIVE"?"rgba(255,58,58,0.5)":b.status==="LIFTED"?"rgba(58,255,122,0.3)":"rgba(240,192,64,0.4)"}}>
      <div className="report-hdr" style={{background:b.status==="ACTIVE"?"rgba(255,58,58,0.04)":"transparent"}}>
        <div style={{flex:1}}><div className="report-id">{b.banId}{b.date&&<span style={{marginLeft:12}}>// ISSUED: {b.date}</span>}</div><div className="report-title" style={{color:b.status==="ACTIVE"?"#ff8888":"var(--text)"}}>{b.targetName} <span style={{fontSize:11,color:"var(--muted)",fontFamily:"'Share Tech Mono',monospace"}}>// {b.slName||"SL Unknown"}</span></div></div>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}><span className={`nex-tag ${b.status==="ACTIVE"?"b-ACTIVE":b.status==="LIFTED"?"b-LIFTED":"b-APPEALED"}`}>{b.status}</span><span className="nex-tag" style={{color:b.banType==="Permanent"?"#ff6666":"var(--gold)"}}>{b.banType.toUpperCase()}</span></div>
      </div>
      <div className="report-body"><div style={{display:"flex",gap:20,flexWrap:"wrap",marginBottom:10}}>{[["REASON",b.reason,"#ff8888"],["ISSUED BY",b.issuedBy,"var(--gold)"]].map(([l,v,c])=>(<div key={l}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--muted)",letterSpacing:2,marginBottom:2}}>{l}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:12,color:c}}>{v}</div></div>))}</div>{b.evidence&&<div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#7a5050",borderLeft:"2px solid rgba(255,58,58,0.25)",paddingLeft:10,marginBottom:6}}>// EVIDENCE: {b.evidence}</div>}{b.notes&&<div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#6a6080",paddingLeft:12}}>// {b.notes}</div>}</div>
      {canIssue&&<div className="report-footer"><button className="nex-btn nex-btn-edit" onClick={()=>{setForm({...b});setEditBan(b);setShowForm(true);}}>✏ EDIT</button>{b.status!=="ACTIVE"&&<button className="nex-btn nex-btn-red" onClick={()=>setStatus(b.id,"ACTIVE")}>⛔ REINSTATE</button>}{b.status!=="APPEALED"&&<button className="nex-btn nex-btn-gold" onClick={()=>setStatus(b.id,"APPEALED")}>⚖ APPEALED</button>}{b.status!=="LIFTED"&&<button className="nex-btn nex-btn-green" onClick={()=>setStatus(b.id,"LIFTED")}>✓ LIFT BAN</button>}<button className="nex-btn nex-btn-del" style={{marginLeft:"auto"}} onClick={()=>del(b.id)}>✕ PURGE</button></div>}
    </div>))}
    {showForm&&<div className="nex-overlay" onClick={()=>setShowForm(false)}><div className="nex-modal" onClick={e=>e.stopPropagation()}>
      <div className="nex-modal-title" style={{color:"var(--red)"}}>{editBan?"✏ EDIT BAN":"⛔ ISSUE BAN"}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Target Name</label><input className="nex-input" value={form.targetName} onChange={e=>setForm({...form,targetName:e.target.value})} placeholder="Operative Name"/></div>
        <div className="nex-field"><label className="nex-label">SL Resident Name</label><input className="nex-input" value={form.slName} onChange={e=>setForm({...form,slName:e.target.value})} placeholder="Name Resident"/></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Reason</label><select className="nex-input" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})}>{BAN_REASONS.map(r=><option key={r}>{r}</option>)}</select></div>
        <div className="nex-field"><label className="nex-label">Ban Type</label><select className="nex-input" value={form.banType} onChange={e=>setForm({...form,banType:e.target.value})}>{["Temporary","Permanent"].map(t=><option key={t}>{t}</option>)}</select></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Date Issued</label><input className="nex-input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div>
        <div className="nex-field"><label className="nex-label">Expiry (Temp)</label><input className="nex-input" type="date" value={form.expiry} onChange={e=>setForm({...form,expiry:e.target.value})}/></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
        <div className="nex-field"><label className="nex-label">Status</label><select className="nex-input" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{["ACTIVE","APPEALED","LIFTED"].map(s=><option key={s}>{s}</option>)}</select></div>
        <div className="nex-field"><label className="nex-label">Issued By</label><input className="nex-input" value={form.issuedBy} onChange={e=>setForm({...form,issuedBy:e.target.value})}/></div>
      </div>
      <div className="nex-field"><label className="nex-label">Evidence / Incident</label><textarea className="nex-input" value={form.evidence} onChange={e=>setForm({...form,evidence:e.target.value})} placeholder="Describe the incident..."/></div>
      <div className="nex-field"><label className="nex-label">Internal Notes</label><input className="nex-input" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Command notes..."/></div>
      <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><button className="nex-btn nex-btn-dn" onClick={()=>setShowForm(false)}>ABORT</button><button className="nex-btn nex-btn-red" onClick={save}>{editBan?"SAVE CHANGES":"ISSUE BAN"}</button></div>
    </div></div>}
  </div>);
}

/* ─── DB ADMIN ─── */
function DBAdminPage({members,setMembers,awards,setAwards,ops,setOps,training,setTraining,bans,setBans,recon,setRecon,addLog,logs,users,setUsers,currentUser}){
  const [confirmAction,setConfirmAction]=useState(null);
  const fileRef=useRef();
  const changeRole=(uid,role)=>{setUsers(users.map(x=>x.id===uid?{...x,role,badge:`role-${role}`,badgeTxt:role.toUpperCase()}:x));addLog(currentUser.username.toUpperCase(),`Role change: ${users.find(x=>x.id===uid)?.username} → ${role}`);};
  const removeUser=uid=>{const u=users.find(x=>x.id===uid);setUsers(users.filter(x=>x.id!==uid));addLog(currentUser.username.toUpperCase(),`Removed user: ${u?.username}`);};
  const exportAll=()=>{const d={members,awards,ops,recon,training,bans,exportedAt:new Date().toISOString()};const b=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});const url=URL.createObjectURL(b);const a=document.createElement("a");a.href=url;a.download="nexyium_db.json";a.click();URL.revokeObjectURL(url);addLog("SYSTEM","Exported DB");};
  const importAll=e=>{const f=e.target.files[0];if(!f) return;const r=new FileReader();r.onload=ev=>{try{const d=JSON.parse(ev.target.result);if(d.members) setMembers(d.members);if(d.awards) setAwards(d.awards);if(d.ops) setOps(d.ops);if(d.recon) setRecon(d.recon);if(d.training) setTraining(d.training);if(d.bans) setBans(d.bans);addLog("SYSTEM","Imported: "+f.name);}catch{addLog("ERROR","Import failed");}};r.readAsText(f);e.target.value="";};
  const CM={clear_members:{title:"PURGE MEMBERS",msg:"Delete ALL member records permanently.",color:"#ff3a3a"},clear_ops:{title:"PURGE OPERATIONS",msg:"Delete ALL operation records permanently.",color:"#ff8c00"},reset_all:{title:"FULL RESET",msg:"COMPLETELY RESET to factory defaults.",color:"#ff0000"}};
  const execConfirm=()=>{if(confirmAction==="clear_members"){setMembers([]);addLog("ADMIN","Cleared members");}else if(confirmAction==="clear_ops"){setOps([]);addLog("ADMIN","Cleared ops");}else if(confirmAction==="reset_all"){setMembers(DEFAULT_MEMBERS);setAwards(DEFAULT_AWARDS);setOps(DEFAULT_OPS);setRecon(DEFAULT_RECON);setTraining(DEFAULT_TRAINING);setBans(DEFAULT_BANS);addLog("ADMIN","Full reset");}setConfirmAction(null);};
  const cm=confirmAction&&CM[confirmAction];
  return(<div>
    <div className="nex-hud-line"><span>⚙ DATABASE ADMIN // IMPERIAL SYSTEMS MANAGEMENT</span></div>
    <div className="db-grid">
      {[[members.length,"#9b4dff","Members"],[awards.length,"#00e5ff","Awards"],[ops.length,"#f0c040","Operations"],[recon.length,"#ff8c00","Recon Rpts"],[training.length,"#ff8c00","Training"],[bans.length,"#ff4444","Bans"],[logs.length,"#3aff7a","Audit Log"]].map(([v,c,l])=>(
        <div key={l} className="db-stat" style={{borderColor:`${c}44`,color:c}}><div className="db-stat-num" style={{color:c}}>{v}</div><div className="db-stat-lbl">{l}</div></div>
      ))}
    </div>
    <div className="db-section" style={{marginBottom:16}}>
      <div className="db-section-hdr"><span className="db-section-title">◈ DATA OPERATIONS</span></div>
      <div style={{padding:"16px 18px",display:"flex",gap:10,flexWrap:"wrap"}}>
        <button className="nex-btn nex-btn-green" onClick={exportAll}>⬇ EXPORT JSON</button>
        <button className="nex-btn nex-btn-primary" onClick={()=>fileRef.current?.click()}>⬆ IMPORT JSON</button>
        <input ref={fileRef} type="file" accept=".json" style={{display:"none"}} onChange={importAll}/>
        <div style={{flex:1}}/>
        <button className="nex-btn nex-btn-red" onClick={()=>setConfirmAction("clear_members")}>✕ PURGE MEMBERS</button>
        <button className="nex-btn nex-btn-orange" onClick={()=>setConfirmAction("clear_ops")}>✕ PURGE OPS</button>
        <button className="nex-btn" style={{borderColor:"rgba(255,0,0,0.6)",color:"#ff4444",fontWeight:900}} onClick={()=>setConfirmAction("reset_all")}>⚠ FULL RESET</button>
      </div>
      {confirmAction&&cm&&<div className="db-confirm-box" style={{margin:"0 18px 16px"}}><div className="db-confirm-title" style={{color:cm.color}}>⚠ {cm.title}</div><div className="db-confirm-msg">{cm.msg}</div><div style={{display:"flex",gap:8}}><button className="nex-btn" style={{borderColor:cm.color+"aa",color:cm.color}} onClick={execConfirm}>CONFIRM EXECUTE</button><button className="nex-btn nex-btn-dn" onClick={()=>setConfirmAction(null)}>ABORT</button></div></div>}
    </div>
    <div className="db-section">
      <div className="db-section-hdr"><span className="db-section-title">🔐 USER ACCOUNTS — {users.length}</span></div>
      <div style={{overflowX:"auto"}}><table className="db-table"><thead><tr><th>Username</th><th>Display</th><th>SL Ident</th><th>Role</th><th>Change Role</th><th>Action</th></tr></thead><tbody>
        {users.map(u=>{const isSelf=u.id===currentUser.id;return(<tr key={u.id}>
          <td style={{color:"var(--text)",fontWeight:600}}>{u.username}{isSelf&&<span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--purpleD)",marginLeft:8}}>[YOU]</span>}</td>
          <td style={{color:"#a090c0"}}>{u.display}</td><td style={{color:"var(--muted)"}}>{u.slName||"—"}</td>
          <td><span className={`login-role-badge ${u.badge}`}>{u.badgeTxt}</span></td>
          <td>{isSelf?<span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#3a2a5a"}}>— SELF —</span>:
            <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{ROLE_ORDER.map(r=>(
              <button key={r} onClick={()=>changeRole(u.id,r)} style={{padding:"2px 8px",fontFamily:"'Orbitron',monospace",fontSize:8,fontWeight:700,cursor:"pointer",border:`1px solid ${u.role===r?ROLE_BORDERS[r]:"var(--border)"}`,background:u.role===r?"rgba(0,0,0,0.3)":"transparent",color:u.role===r?ROLE_COLORS[r]:"var(--muted)",transition:"all 0.15s",clipPath:"polygon(0 0,calc(100% - 4px) 0,100% 4px,100% 100%,4px 100%,0 calc(100% - 4px))",opacity:u.role===r?1:0.5}}>{r.toUpperCase()}</button>
            ))}</div>}
          </td>
          <td>{isSelf?null:<button className="nex-btn nex-btn-del" style={{fontSize:8,padding:"3px 10px"}} onClick={()=>removeUser(u.id)}>✕ REVOKE</button>}</td>
        </tr>);})}
      </tbody></table></div>
    </div>
    <div className="db-section"><div className="db-section-hdr"><span className="db-section-title">👥 MEMBERS — {members.length}</span></div>
      {members.length===0?<div className="nex-empty" style={{padding:24}}>// EMPTY //</div>:<div style={{overflowX:"auto"}}><table className="db-table"><thead><tr><th>Name</th><th>SL Ident</th><th>Rank</th><th>Legions</th><th>Branches</th><th>Enlisted</th></tr></thead><tbody>
        {members.map(m=>{const rank=getRankById(m.rankId);const lgs=(m.legionIds||[]).map(getLegion).filter(Boolean);const brs=(m.branchIds||[]).map(getBranch).filter(Boolean);const divs=(m.divisionIds||[]).map(getDivision).filter(Boolean);return(<tr key={m.id}><td style={{color:"var(--text)",fontWeight:600}}>{m.name}</td><td style={{color:"var(--muted)"}}>{m.slName}</td><td style={{color:tierColor(m.rankId)}}>{rank?.code} {rank?.title}</td><td>{[...lgs,...divs].map(x=><span key={x.id} style={{marginRight:4,color:x.color}}>{x.icon} {x.name}</span>)}{!lgs.length&&!divs.length&&<span style={{color:"var(--muted)"}}>—</span>}</td><td>{brs.map(b=><span key={b.id} style={{marginRight:4,color:b.color}}>{b.icon} {b.name}</span>)}{!brs.length&&<span style={{color:"var(--muted)"}}>—</span>}</td><td style={{color:"var(--muted)"}}>{m.joinDate||"—"}</td></tr>);})}
      </tbody></table></div>}
    </div>
    <div className="db-section"><div className="db-section-hdr"><span className="db-section-title">📋 AUDIT LOG — {logs.length}</span></div>
      <div style={{maxHeight:250,overflowY:"auto"}}>{[...logs].reverse().map((l,i)=>(<div key={i} className="db-log"><span className="db-log-time">[{l.time}]</span><span className="db-log-actor">{l.actor}</span><span style={{color:"var(--muted)"}}>›</span><span style={{color:"var(--text)"}}>{l.msg}</span></div>))}</div>
    </div>
  </div>);
}

/* ─── COMMAND ─── */
function CommandPage({members,ops,training,bans,users,auth,threatLevel,setThreatLevel,addLog,recon}){
  const tl=THREAT_LEVELS[threatLevel];
  const terC=members.filter(m=>(m.legionIds||[]).includes("terrestrialis")).length;
  const aeroC=members.filter(m=>(m.legionIds||[]).includes("aeronautica")).length;
  const templC=members.filter(m=>isTemplarii(m.rankId)).length;
  const divC=members.filter(m=>(m.divisionIds||[]).length>0).length;
  const maxU=Math.max(terC,aeroC,templC,divC,1);
  const activeBans=bans.filter(b=>b.status==="ACTIVE").length;
  const pendingT=training.filter(t=>t.result==="PENDING").length;
  const appealedB=bans.filter(b=>b.status==="APPEALED").length;
  const opsNoOutcome=ops.filter(o=>!o.outcome||o.outcome.trim()==="").length;
  const officerC=users.filter(u=>["officer","admin"].includes(u.role)).length;
  const docC=users.filter(u=>u.role==="doctrina").length;
  const totalDeploy=ops.reduce((a,o)=>a+(o.soldiers?.length||0),0);
  const criticalRecon=recon.filter(r=>r.threatAssessment==="Critical"&&r.status!=="CLASSIFIED").length;
  const alerts=[];
  if(threatLevel==="Omega") alerts.push({color:"#ff3a3a",icon:"🔴",msg:"THREAT LEVEL OMEGA — ALL UNITS ON IMMEDIATE STANDBY"});
  if(threatLevel==="Beta") alerts.push({color:"#f0c040",icon:"🟡",msg:"THREAT LEVEL BETA — ELEVATED VIGILANCE IN EFFECT"});
  if(criticalRecon>0) alerts.push({color:"#ff8c00",icon:"🔍",msg:`${criticalRecon} CRITICAL recon report${criticalRecon>1?"s":""} require command review`});
  if(activeBans>0) alerts.push({color:"var(--red)",icon:"⛔",msg:`${activeBans} active ban${activeBans>1?"s":""} on record`});
  if(pendingT>0) alerts.push({color:"var(--gold)",icon:"⏸",msg:`${pendingT} training report${pendingT>1?"s":""} awaiting result`});
  if(appealedB>0) alerts.push({color:"var(--gold)",icon:"⚖",msg:`${appealedB} ban appeal${appealedB>1?"s":""} require review`});
  if(opsNoOutcome>0) alerts.push({color:"var(--cyan)",icon:"◉",msg:`${opsNoOutcome} operation${opsNoOutcome>1?"s":""} pending after-action report`});
  if(alerts.length===0) alerts.push({color:"var(--green)",icon:"✓",msg:"All systems nominal — no critical alerts"});
  const changeThreat=lvl=>{setThreatLevel(lvl);addLog(auth.username.toUpperCase(),`Threat Level → ${lvl.toUpperCase()}`);};
  return(<div>
    <div className="nex-hud-line"><span>👑 IMPERIAL COMMAND OVERVIEW // {auth.display.toUpperCase()}</span></div>
    <div className="threat-panel" style={{borderColor:tl.border,background:tl.bg,boxShadow:`0 0 30px ${tl.glow}`,color:tl.color,marginBottom:20}}>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}>
        <div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,letterSpacing:3,color:tl.color,opacity:0.7,marginBottom:6}}>// IMPERIAL THREAT LEVEL</div><div style={{fontFamily:"'Orbitron',monospace",fontSize:32,fontWeight:900,letterSpacing:6,color:tl.color,textShadow:`0 0 20px ${tl.glow}`}}>{tl.label}</div><div className="threat-ticker" style={{color:tl.color}}>{tl.desc}</div></div>
        <div style={{display:"flex",flexDirection:"column",gap:6,alignItems:"flex-end"}}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,letterSpacing:2,color:tl.color,opacity:0.6}}>// COMMAND OVERRIDE</div><div className="threat-btns">{Object.entries(THREAT_LEVELS).map(([lvl,cfg])=>(<button key={lvl} className={`threat-btn${threatLevel===lvl?" active":""}`} style={{borderColor:cfg.border,color:cfg.color,background:threatLevel===lvl?cfg.bg:"transparent",boxShadow:threatLevel===lvl?`0 0 12px ${cfg.glow}`:"none",fontWeight:threatLevel===lvl?900:600}} onClick={()=>changeThreat(lvl)}>{cfg.label}</button>))}</div></div>
      </div>
    </div>
    <div className="cmd-grid">
      {[[members.length,"var(--purple)","rgba(155,77,255,0.4)","TOTAL PERSONNEL","Active in registry"],[ops.length,"var(--gold)","rgba(240,192,64,0.4)","OPERATIONS LOGGED","All time"],[totalDeploy,"var(--cyan)","rgba(0,229,255,0.35)","SOLDIER DEPLOYMENTS","Across all ops"],[recon.length,"#ff8c00","rgba(255,140,0,0.4)","RECON REPORTS","Intel filed"],[activeBans,"#ff6666","rgba(255,58,58,0.3)","ACTIVE BANS","Current restrictions"],[officerC,"var(--gold)","rgba(240,192,64,0.4)","OFFICERS ON FILE","Officer + Admin"]].map(([v,c,bc,lbl,sub])=>(
        <div key={lbl} className="cmd-card" style={{borderColor:bc,color:c}}><div className="cmd-card-val" style={{color:c}}>{v}</div><div className="cmd-card-lbl">{lbl}</div><div className="cmd-card-sub" style={{color:bc}}>{sub}</div></div>
      ))}
    </div>
    <div className="cmd-section" style={{marginBottom:20}}>
      <div className="cmd-section-hdr" style={{color:"var(--gold)"}}>⚠ COMMAND ALERTS</div>
      <div style={{padding:"12px 18px"}}>{alerts.map((a,i)=>(<div key={i} className="cmd-alert" style={{borderLeftColor:a.color,color:a.color,background:`${a.color}08`,marginBottom:i<alerts.length-1?6:0}}><span style={{fontSize:14}}>{a.icon}</span><span>{a.msg}</span></div>))}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
      <div className="cmd-section"><div className="cmd-section-hdr" style={{color:"#3aaa5a"}}>🛡️ UNIT STRENGTH</div>
        {[["Terrestrialis",terC,"#3aaa5a"],["Aeronáutica",aeroC,"#2a5aaa"],["Templarii",templC,"#9b4dff"],["Support Divs.",divC,"#aa7a1a"]].map(([name,count,color])=>(<div key={name} className="cmd-row"><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color,minWidth:110}}>{name}</span><div className="cmd-unit-bar"><div className="cmd-unit-fill" style={{width:`${(count/maxU)*100}%`,background:color}}/></div><span className="cmd-readiness" style={{color}}>{count}</span></div>))}
      </div>
      <div className="cmd-section"><div className="cmd-section-hdr" style={{color:"#ff8c00"}}>🔍 RECENT RECON</div>
        {recon.length===0&&<div style={{padding:"16px 18px",fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#2a1a4a"}}>// NO RECON REPORTS //</div>}
        {[...recon].reverse().slice(0,5).map(r=>(<div key={r.id} className="cmd-row"><span className={`recon-threat-badge rt-${r.threatAssessment}`} style={{fontSize:9,padding:"1px 6px"}}>{r.threatAssessment.toUpperCase()}</span><div style={{flex:1}}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text)"}}>{r.sector||r.reportId}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--muted)"}}>{r.submittedBy}</div></div><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:r.status==="CLASSIFIED"?"var(--purple)":r.status==="FILED"?"var(--green)":"var(--muted)"}}>{r.status}</span></div>))}
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div className="cmd-section"><div className="cmd-section-hdr" style={{color:"var(--gold)"}}>⚔️ RECENT OPERATIONS</div>
        {ops.length===0&&<div style={{padding:"16px 18px",fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#2a1a4a"}}>// NO OPERATIONS //</div>}
        {[...ops].reverse().slice(0,5).map(o=>(<div key={o.id} className="cmd-row"><div style={{flex:1}}><div style={{fontFamily:"'Orbitron',monospace",fontSize:11,fontWeight:700,color:"var(--text)"}}>{o.name}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--muted)"}}>{o.theater||"Unknown"} // {o.soldiers?.length||0} soldiers</div></div><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:o.outcome?"var(--green)":"var(--muted)"}}>{o.outcome?"AAR ✓":"Pending"}</span></div>))}
      </div>
      <div className="cmd-section"><div className="cmd-section-hdr" style={{color:"var(--red)"}}>⛔ ACTIVE BANS</div>
        {bans.filter(b=>b.status==="ACTIVE").length===0&&<div style={{padding:"16px 18px",fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#2a1a4a"}}>// NO ACTIVE BANS //</div>}
        {bans.filter(b=>b.status==="ACTIVE").map(b=>(<div key={b.id} className="cmd-row"><div style={{width:8,height:8,borderRadius:"50%",background:"var(--red)",flexShrink:0}}/><div style={{flex:1}}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#ff8888"}}>{b.targetName}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--muted)"}}>{b.reason}</div></div><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:b.banType==="Permanent"?"#ff4444":"var(--gold)"}}>{b.banType.toUpperCase()}</span></div>))}
      </div>
    </div>
  </div>);
}

/* ─── MAIN APP ─── */
export default function App(){
  const [auth,setAuth]=useState(null);
  const [users,setUsers]=useState(USERS);
  const [tab,setTab]=useState("command");
  const [opsSubTab,setOpsSubTab]=useState("ops");
  const [awards,setAwards]=useState(DEFAULT_AWARDS);
  const [members,setMembers]=useState(DEFAULT_MEMBERS);
  const [ops,setOps]=useState(DEFAULT_OPS);
  const [recon,setRecon]=useState(DEFAULT_RECON);
  const [training,setTraining]=useState(DEFAULT_TRAINING);
  const [bans,setBans]=useState(DEFAULT_BANS);
  const [threatLevel,setThreatLevel]=useState("Alpha");
  const [auditLogs,setAuditLogs]=useState([{time:"00:00:00",actor:"SYSTEM",msg:"Database initialized"}]);
  const addLog=(actor,msg)=>setAuditLogs(l=>[...l,{time:now(),actor,msg}]);

  const [showAddM,setShowAddM]=useState(false);
  const [showAddA,setShowAddA]=useState(false);
  const [editMember,setEditMember]=useState(null);
  const [editOp,setEditOp]=useState(null);
  const [showAddOp,setShowAddOp]=useState(false);
  const [editRecon,setEditRecon]=useState(null);
  const [showAddRecon,setShowAddRecon]=useState(false);
  const [reconForm,setReconForm]=useState(BLANK_RECON);
  const [search,setSearch]=useState("");
  const [rFilter,setRFilter]=useState("all");
  const [legionView,setLegionView]=useState("legions");
  const [newM,setNewM]=useState({...BLANK_MEMBER});
  const [newA,setNewA]=useState({name:"",abbr:"",description:"",tier:"All"});
  const [opForm,setOpForm]=useState(BLANK_OP);
  const [soldierSearch,setSoldierSearch]=useState("");

  const isAdmin=auth?.role==="admin";
  const isOfficer=auth?.role==="officer"||isAdmin;
  const isDoctrina=auth?.role==="doctrina";
  const canWrite=isOfficer;
  const canTraining=isDoctrina||isOfficer;
  const canBan=isOfficer;
  const canCommand=isOfficer;

  const handleLogin=u=>{setAuth(u);addLog(u.username.toUpperCase(),`Login — Role: ${u.role.toUpperCase()}`);setTab(["officer","admin"].includes(u.role)?"command":"roster");};
  const handleLogout=()=>{addLog(auth.username.toUpperCase(),"Logged out");setAuth(null);};

  const canLeg=r=>["L2","L3","L4","L5","L6","WO1","WO2","O1","O2","O3","O4","C1","E1"].includes(r)&&!isTemplarii(r);
  const canBr=r=>["L3","L4","L5","L6","WO1","WO2","O1","O2","O3","O4","C1","E1"].includes(r)&&!isTemplarii(r);
  const templTier=TIERS.find(t=>t.isTemplarii);

  // Toggle helpers for multi-assign
  const toggleArr=(arr,val)=>arr.includes(val)?arr.filter(x=>x!==val):[...arr,val];

  const addMember=()=>{if(!newM.name||!newM.slName) return;setMembers([...members,{...newM,id:Date.now()}]);addLog(auth.username.toUpperCase(),`Enlisted: ${newM.name}`);setNewM({...BLANK_MEMBER});setShowAddM(false);};
  const addAward=()=>{if(!newA.name) return;setAwards([...awards,{...newA,id:Date.now()}]);addLog(auth.username.toUpperCase(),`Award: ${newA.name}`);setNewA({name:"",abbr:"",description:"",tier:"All"});setShowAddA(false);};
  const saveOp=()=>{if(!opForm.name) return;if(editOp){setOps(ops.map(o=>o.id===editOp.id?{...opForm,id:editOp.id}:o));addLog(auth.username.toUpperCase(),`Modified op: ${opForm.name}`);}else{const mid=opForm.missionId||"OP-"+String(ops.length+1).padStart(4,"0");setOps([...ops,{...opForm,id:Date.now(),missionId:mid}]);addLog(auth.username.toUpperCase(),`Logged op: ${opForm.name}`);}setOpForm(BLANK_OP);setEditOp(null);setShowAddOp(false);setSoldierSearch("");};
  const saveRecon=()=>{if(!reconForm.sector&&!reconForm.findings) return;if(editRecon){setRecon(recon.map(r=>r.id===editRecon.id?{...reconForm,id:editRecon.id,reportId:editRecon.reportId}:r));addLog(auth.username.toUpperCase(),`Edited recon: ${editRecon.reportId}`);}else{const rid="RCN-"+String(recon.length+1).padStart(4,"0");setRecon([...recon,{...reconForm,id:Date.now(),reportId:rid}]);addLog(auth.username.toUpperCase(),`Recon ${rid}: ${reconForm.sector}`);}setReconForm(BLANK_RECON);setEditRecon(null);setShowAddRecon(false);};
  const delRecon=id=>{setRecon(recon.filter(r=>r.id!==id));addLog(auth.username.toUpperCase(),"Purged recon #"+id);};

  const promote=mid=>{const m=members.find(x=>x.id===mid);setMembers(members.map(mbr=>{if(mbr.id!==mid) return mbr;const tier=getTierForRank(mbr.rankId),tr=tier?.ranks||[];const ti=tr.findIndex(r=>r.id===mbr.rankId);if(ti<tr.length-1) return {...mbr,rankId:tr[ti+1].id};if(!tier?.isTemplarii){const nr=TIERS.filter(t=>!t.isTemplarii).flatMap(t=>t.ranks);const gi=nr.findIndex(r=>r.id===mbr.rankId);if(gi<nr.length-1) return {...mbr,rankId:nr[gi+1].id};}return mbr;}));addLog(auth.username.toUpperCase(),`Promoted: ${m?.name}`);};
  const demote=mid=>{const m=members.find(x=>x.id===mid);setMembers(members.map(mbr=>{if(mbr.id!==mid) return mbr;const tier=getTierForRank(mbr.rankId),tr=tier?.ranks||[];const ti=tr.findIndex(r=>r.id===mbr.rankId);if(ti>0) return {...mbr,rankId:tr[ti-1].id};if(!tier?.isTemplarii){const nr=TIERS.filter(t=>!t.isTemplarii).flatMap(t=>t.ranks);const gi=nr.findIndex(r=>r.id===mbr.rankId);if(gi>0) return {...mbr,rankId:nr[gi-1].id};}return mbr;}));addLog(auth.username.toUpperCase(),`Demoted: ${m?.name}`);};
  const toggleAward=(mid,aid)=>setMembers(members.map(m=>m.id!==mid?m:{...m,awards:m.awards.includes(aid)?m.awards.filter(a=>a!==aid):[...m.awards,aid]}));
  const updMember=(mid,patch)=>{setMembers(prev=>prev.map(m=>m.id!==mid?m:{...m,...patch}));if(editMember?.id===mid) setEditMember(em=>({...em,...patch}));};
  const delMember=id=>{const m=members.find(x=>x.id===id);setMembers(members.filter(m=>m.id!==id));addLog(auth.username.toUpperCase(),`Removed: ${m?.name}`);};
  const delAward=id=>{const a=awards.find(x=>x.id===id);setAwards(awards.filter(a=>a.id!==id));addLog(auth.username.toUpperCase(),`Deleted award: ${a?.name}`);};
  const delOp=id=>{const o=ops.find(x=>x.id===id);setOps(ops.filter(o=>o.id!==id));addLog(auth.username.toUpperCase(),`Purged op: ${o?.name}`);};
  const openEditOp=op=>{setOpForm({...op,soldiers:op.soldiers||[]});setEditOp(op);setShowAddOp(true);setSoldierSearch("");};
  const toggleSoldier=name=>{const already=opForm.soldiers.includes(name);setOpForm({...opForm,soldiers:already?opForm.soldiers.filter(s=>s!==name):[...opForm.soldiers,name]});};

  // Filtered roster
  const filtered=()=>{
    let list=members.filter(m=>m.name.toLowerCase().includes(search.toLowerCase())||m.slName.toLowerCase().includes(search.toLowerCase()));
    if(rFilter==="templarii") return list.filter(m=>isTemplarii(m.rankId));
    if(rFilter==="terrestrialis") return list.filter(m=>(m.legionIds||[]).includes("terrestrialis"));
    if(rFilter==="aeronautica") return list.filter(m=>(m.legionIds||[]).includes("aeronautica"));
    const bids=["peditatus","machinari","aerarii","navalis","arbites","artificium","judicator","diplomatia"];
    if(bids.includes(rFilter)) return list.filter(m=>(m.branchIds||[]).includes(rFilter));
    const dids=["magister_militum","doctrina_div","infrastructura"];
    if(dids.includes(rFilter)) return list.filter(m=>(m.divisionIds||[]).includes(rFilter));
    return list;
  };

  const stats={terra:members.filter(m=>(m.legionIds||[]).includes("terrestrialis")).length,aero:members.filter(m=>(m.legionIds||[]).includes("aeronautica")).length,templ:members.filter(m=>isTemplarii(m.rankId)).length,total:members.length};
  const opStats={total:ops.length,withAAR:ops.filter(o=>o.outcome&&o.outcome.trim()!=="").length,noAAR:ops.filter(o=>!o.outcome||o.outcome.trim()==="").length,soldiers:ops.reduce((a,o)=>a+(o.soldiers?.length||0),0)};
  const tl=THREAT_LEVELS[threatLevel];
  const filteredSoldiers=members.filter(m=>m.name.toLowerCase().includes(soldierSearch.toLowerCase()));

  // Member card with multi-legion/branch display
  const MemberCard=({m})=>{
    const rank=getRankById(m.rankId),tc=tierColor(m.rankId),isTem=isTemplarii(m.rankId);
    const legions=(m.legionIds||[]).map(getLegion).filter(Boolean);
    const divs=(m.divisionIds||[]).map(getDivision).filter(Boolean);
    const branches=(m.branchIds||[]).map(getBranch).filter(Boolean);
    return(<div className={`nex-member${isTem?" knight":""}`}><div className="nex-member-top"><div style={{flex:1,minWidth:200}}>
      <div className="nex-member-id"><span className="nex-code" style={{borderColor:tc+"66"}}>{rank?.code}</span><span className="nex-member-name">{m.name}</span><span className="nex-member-sl">// {m.slName}</span></div>
      <div className="nex-member-rank" style={{color:isTem?"#c8aaff":"#a090c0"}}>{rank?.title}{m.joinDate&&<span style={{color:"#3a3050",marginLeft:16,fontFamily:"'Share Tech Mono',monospace",fontSize:11}}>ENLISTED: {m.joinDate}</span>}</div>
      <div className="nex-badge-row">
        {legions.map(lg=><span key={lg.id} className="nex-badge" style={{borderColor:lg.color+"55",color:lg.color}}>{lg.icon} {lg.name}</span>)}
        {divs.map(dv=><span key={dv.id} className="nex-badge" style={{borderColor:dv.color+"55",color:dv.color}}>{dv.icon} {dv.name}</span>)}
        {branches.map(br=><span key={br.id} className="nex-badge" style={{borderColor:br.color+"55",color:br.color}}>{br.icon} {br.name} [{br.abbr}]</span>)}
      </div>
      {m.notes&&<div className="nex-notes">// {m.notes}</div>}
      <div style={{display:"flex",gap:4,flexWrap:"wrap",marginTop:4}}>{(m.awards||[]).map(aid=>{const aw=awards.find(a=>a.id===aid);return aw?<span key={aid} className={aw.tier==="Templarii — Emperias' Guard"?"nex-badge nex-knight-award":"nex-badge nex-award"}>{aw.tier==="Templarii — Emperias' Guard"?"⚜️":"◈"} {aw.abbr||aw.name}</span>:null;})}</div>
    </div>
    {canWrite&&<div className="nex-btn-row"><button className="nex-btn nex-btn-up" onClick={()=>promote(m.id)}>▲ PROMO</button><button className="nex-btn nex-btn-dn" onClick={()=>demote(m.id)}>▼ DEMOTE</button><button className={`nex-btn ${isTem?"nex-btn-knight":"nex-btn-edit"}`} onClick={()=>setEditMember(m)}>✏ EDIT</button><button className="nex-btn nex-btn-del" onClick={()=>delMember(m.id)}>✕</button></div>}
  </div></div>);};

  const LegionCard=({entity,memberCount})=>{
    const countFn=entity.branches
      ?m=>(m.legionIds||[]).includes(entity.id)
      :m=>(m.divisionIds||[]).includes(entity.id);
    const brCountFn=br=>m=>(m.branchIds||[]).includes(br.id);
    return(<div className="nex-legion-card" style={{borderLeftColor:entity.color,marginBottom:16}}><div className="nex-legion-hdr"><div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16}}><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}><span style={{fontSize:28}}>{entity.icon}</span><div><div className="nex-legion-title">{entity.name}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,letterSpacing:2,marginTop:4,color:entity.color}}>{entity.tagline}</div></div></div><div style={{fontSize:13,color:"#8a8090",lineHeight:1.7,marginTop:10}}>{entity.description}</div></div><div className="nex-legion-count" style={{borderColor:entity.color+"66",color:entity.color,flexShrink:0}}><div style={{fontSize:10,fontFamily:"'Share Tech Mono',monospace",letterSpacing:2,color:"#6a5a7a",marginBottom:2}}>PERSONNEL</div>{memberCount}</div></div></div>
    {(entity.branches||entity.subUnits||[]).length>0&&<div className="nex-branches"><div className="nex-section-label">{entity.branches?"Combat Branches":"Sub-Units"}</div><div className="nex-branch-grid">{(entity.branches||entity.subUnits).map(b=>(<div key={b.id} className="nex-branch" style={{borderColor:b.color+"55",color:b.color,background:`${b.color}08`}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><span style={{fontSize:20}}>{b.icon}</span><div style={{flex:1}}><div className="nex-branch-name" style={{color:b.color}}>{b.name}</div><div className="nex-branch-abbr">[{b.abbr}]</div></div><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:b.color+"aa"}}>{members.filter(brCountFn(b)).length}</span></div><div className="nex-branch-desc">{b.description}</div></div>))}</div></div>}
  </div>);};

  // Member form helper — shared by add & edit
  const MemberFormFields=({form,setForm})=>{
    const showLeg=canLeg(form.rankId);
    const showBr=canBr(form.rankId);
    const allBranches=showBr
      ?[...LEGIONS.flatMap(l=>l.branches.map(b=>({...b,parentName:l.name}))), ...DIVISIONS.flatMap(d=>d.subUnits.map(u=>({...u,parentName:d.name})))]
      :[];
    return(<>
      {[["DESIGNATION","name","text"],["SL IDENT","slName","text"],["ENLISTMENT DATE","joinDate","date"]].map(([lbl,key,type])=>(<div key={key} className="nex-field"><label className="nex-label">{lbl}</label><input className="nex-input" type={type} value={form[key]||""} onChange={e=>setForm({...form,[key]:e.target.value})}/></div>))}
      <div className="nex-field"><label className="nex-label">RANK</label><select className="nex-input" value={form.rankId} onChange={e=>setForm({...form,rankId:e.target.value})}>{TIERS.map(t=><optgroup key={t.name} label={t.isTemplarii?`⚜️ ${t.name}`:t.name}>{t.ranks.map(r=><option key={r.id} value={r.id}>{r.code} — {r.title}</option>)}</optgroup>)}</select></div>
      <div className="nex-field"><label className="nex-label">FIELD NOTES</label><input className="nex-input" value={form.notes||""} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Special notes..."/></div>
      <div className="nex-divider"/>
      {showLeg&&<>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
          <div className="nex-field"><label className="nex-label">LEGIONS ({(form.legionIds||[]).length} selected)</label><MultiPicker items={LEGIONS} selected={form.legionIds||[]} onToggle={id=>setForm({...form,legionIds:toggleArr(form.legionIds||[],id)})}/></div>
          <div className="nex-field"><label className="nex-label">SUPPORT DIVISIONS ({(form.divisionIds||[]).length} selected)</label><MultiPicker items={DIVISIONS} selected={form.divisionIds||[]} onToggle={id=>setForm({...form,divisionIds:toggleArr(form.divisionIds||[],id)})}/></div>
        </div>
      </>}
      {showBr&&allBranches.length>0&&<div className="nex-field"><label className="nex-label">BRANCHES & SUB-UNITS ({(form.branchIds||[]).length} selected)</label><MultiPicker items={allBranches} selected={form.branchIds||[]} onToggle={id=>setForm({...form,branchIds:toggleArr(form.branchIds||[],id)})}/></div>}
      <div className="nex-divider"/>
      <label className="nex-label" style={{marginBottom:8}}>CITATIONS & HONOURS</label>
      {awards.map(a=>{const isK=a.tier==="Templarii — Emperias' Guard";return(<label key={a.id} className="nex-check-row"><input type="checkbox" checked={(form.awards||[]).includes(a.id)} onChange={()=>setForm({...form,awards:toggleArr(form.awards||[],a.id)})}/><span style={{flex:1}}>{isK?"⚜️":"◈"} {a.name}</span>{a.abbr&&<span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#5a4a7a"}}>[{a.abbr}]</span>}</label>);})}
    </>);
  };

  const OpCard=({op})=>(<div className="ops-card">
    <div className="ops-hdr"><div style={{flex:1}}><div className="ops-mission-id">{op.missionId}{op.date&&<span style={{marginLeft:12}}>// {op.date}</span>}</div><div className="ops-name">{op.name}</div></div>
      {op.outcome?<span className="nex-tag" style={{color:"var(--green)",borderColor:"rgba(58,255,122,0.4)",background:"rgba(58,255,122,0.06)",alignSelf:"center"}}>AAR FILED</span>:<span className="nex-tag" style={{color:"var(--muted)",alignSelf:"center"}}>PENDING AAR</span>}
    </div>
    <div className="ops-body">
      <div className="ops-meta-row">
        {op.theater&&<div className="ops-meta-item"><span className="ops-meta-lbl">Theater</span><span className="ops-meta-val" style={{color:"#c8aaff"}}>{op.theater}</span></div>}
        {op.commandingOfficer&&<div className="ops-meta-item"><span className="ops-meta-lbl">C.O.</span><span className="ops-meta-val" style={{color:"#f0c040"}}>{op.commandingOfficer}</span></div>}
        {op.soldiers&&op.soldiers.length>0&&<div className="ops-meta-item"><span className="ops-meta-lbl">Deployed</span><span className="ops-meta-val" style={{color:"var(--purple)"}}>{op.soldiers.length} personnel</span></div>}
      </div>
      {op.soldiers&&op.soldiers.length>0&&<div style={{marginBottom:10}}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--muted)",letterSpacing:2,marginBottom:6}}>// PARTICIPATING SOLDIERS</div><div className="ops-soldiers-grid">{op.soldiers.map(s=><span key={s} className="ops-soldier-chip">⚔ {s}</span>)}</div></div>}
      {op.objective&&<div className="ops-objective">{op.objective}</div>}
      {op.outcome&&<div className="ops-outcome">◈ {op.outcome}</div>}
      {op.notes&&<div className="nex-notes" style={{marginTop:8}}>// {op.notes}</div>}
    </div>
    {canWrite&&<div className="ops-footer"><button className="nex-btn nex-btn-edit" onClick={()=>openEditOp(op)}>✏ EDIT</button><button className="nex-btn nex-btn-del" style={{marginLeft:"auto"}} onClick={()=>delOp(op.id)}>✕ PURGE</button></div>}
  </div>);

  const THREAT_COLORS={Low:"#3aff7a",Medium:"#f0c040",High:"#ff8c00",Critical:"#ff3a3a"};
  const ReconCard=({r})=>{const linkedOp=ops.find(o=>o.missionId===r.opId);const tc=THREAT_COLORS[r.threatAssessment]||"var(--muted)";return(<div className="recon-card" style={{borderColor:`${tc}44`}}>
    <div className="ops-hdr"><div style={{flex:1}}><div className="ops-mission-id">{r.reportId}{r.date&&<span style={{marginLeft:12}}>// {r.date}</span>}{r.opId&&<span style={{marginLeft:12,color:"var(--purple)"}}>◈ {r.opId}</span>}</div><div className="ops-name" style={{color:"#ffd070"}}>{r.sector||"Unknown Sector"}</div></div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5}}>
        <span className={`recon-threat-badge rt-${r.threatAssessment}`}>{r.threatAssessment.toUpperCase()}</span>
        <span className={`recon-threat-badge rs-${r.status}`}>{r.status}</span>
        {r.classification==="CLASSIFIED"&&<span className="nex-tag" style={{color:"var(--purple)",borderColor:"rgba(155,77,255,0.4)",background:"rgba(155,77,255,0.08)"}}>🔒 CLASSIFIED</span>}
      </div>
    </div>
    <div className="ops-body">
      <div className="ops-meta-row">
        <div className="ops-meta-item"><span className="ops-meta-lbl">Submitted By</span><span className="ops-meta-val" style={{color:"#f0c040"}}>{r.submittedBy||"—"}</span></div>
        {linkedOp&&<div className="ops-meta-item"><span className="ops-meta-lbl">Linked Op</span><span className="ops-meta-val" style={{color:"#c8aaff"}}>{linkedOp.name}</span></div>}
      </div>
      {r.findings&&<div style={{marginBottom:10}}><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--muted)",letterSpacing:2,marginBottom:4}}>// FIELD FINDINGS</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"#c0b8d8",lineHeight:1.7,borderLeft:`2px solid ${tc}44`,paddingLeft:10}}>{r.findings}</div></div>}
      {r.recommendations&&<div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"var(--muted)",letterSpacing:2,marginBottom:4}}>// RECOMMENDATIONS</div><div className="ops-outcome">◈ {r.recommendations}</div></div>}
    </div>
    {canWrite&&<div className="ops-footer"><button className="nex-btn nex-btn-edit" onClick={()=>{setReconForm({...r});setEditRecon(r);setShowAddRecon(true);}}>✏ EDIT</button>{r.status!=="FILED"&&<button className="nex-btn nex-btn-green" onClick={()=>{setRecon(recon.map(x=>x.id===r.id?{...x,status:"FILED"}:x));}}>✓ MARK FILED</button>}{r.status!=="CLASSIFIED"&&<button className="nex-btn" style={{borderColor:"rgba(155,77,255,0.4)",color:"var(--purple)"}} onClick={()=>{setRecon(recon.map(x=>x.id===r.id?{...x,status:"CLASSIFIED"}:x));}}>🔒 CLASSIFY</button>}<button className="nex-btn nex-btn-del" style={{marginLeft:"auto"}} onClick={()=>delRecon(r.id)}>✕ PURGE</button></div>}
  </div>);};

  const ReconFormModal=({onClose})=>(<div className="nex-overlay" onClick={onClose}><div className="nex-modal" onClick={e=>e.stopPropagation()}>
    <div className="nex-modal-title" style={{color:"#ff8c00"}}>{editRecon?"✏ EDIT RECON REPORT":"🔍 FILE RECON REPORT"}</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
      <div className="nex-field"><label className="nex-label">Linked Op ID</label><select className="nex-input" value={reconForm.opId} onChange={e=>setReconForm({...reconForm,opId:e.target.value})}><option value="">— Standalone —</option>{ops.map(o=><option key={o.id} value={o.missionId}>{o.missionId} — {o.name}</option>)}</select></div>
      <div className="nex-field"><label className="nex-label">Date</label><input className="nex-input" type="date" value={reconForm.date} onChange={e=>setReconForm({...reconForm,date:e.target.value})}/></div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
      <div className="nex-field"><label className="nex-label">Submitted By</label><input className="nex-input" value={reconForm.submittedBy} onChange={e=>setReconForm({...reconForm,submittedBy:e.target.value})} placeholder="Operative Name"/></div>
      <div className="nex-field"><label className="nex-label">Sector / Area</label><input className="nex-input" value={reconForm.sector} onChange={e=>setReconForm({...reconForm,sector:e.target.value})} placeholder="Location or Grid Reference"/></div>
    </div>
    <div className="nex-field"><label className="nex-label">Field Findings</label><textarea className="nex-input" style={{minHeight:90}} value={reconForm.findings} onChange={e=>setReconForm({...reconForm,findings:e.target.value})} placeholder="Describe observed enemy activity, fortifications, movements..."/></div>
    <div className="nex-field"><label className="nex-label">Recommendations</label><textarea className="nex-input" value={reconForm.recommendations} onChange={e=>setReconForm({...reconForm,recommendations:e.target.value})} placeholder="Tactical recommendations based on findings..."/></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"0 14px"}}>
      <div className="nex-field"><label className="nex-label">Threat Assessment</label><select className="nex-input" value={reconForm.threatAssessment} onChange={e=>setReconForm({...reconForm,threatAssessment:e.target.value})}>{["Low","Medium","High","Critical"].map(t=><option key={t}>{t}</option>)}</select></div>
      <div className="nex-field"><label className="nex-label">Status</label><select className="nex-input" value={reconForm.status} onChange={e=>setReconForm({...reconForm,status:e.target.value})}>{["PENDING","FILED","CLASSIFIED"].map(s=><option key={s}>{s}</option>)}</select></div>
      <div className="nex-field"><label className="nex-label">Classification</label><select className="nex-input" value={reconForm.classification} onChange={e=>setReconForm({...reconForm,classification:e.target.value})}>{["STANDARD","CLASSIFIED"].map(c=><option key={c}>{c}</option>)}</select></div>
    </div>
    <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><button className="nex-btn nex-btn-dn" onClick={onClose}>ABORT</button><button className="nex-btn nex-btn-orange" onClick={saveRecon}>{editRecon?"SAVE CHANGES":"FILE REPORT"}</button></div>
  </div></div>);

  const OpFormModal=({onClose})=>(<div className="nex-overlay" onClick={onClose}><div className="nex-modal" onClick={e=>e.stopPropagation()}>
    <div className="nex-modal-title" style={{color:"var(--gold)"}}>{editOp?"✏ MODIFY OPERATION":"◉ LOG NEW OPERATION"}</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
      <div className="nex-field"><label className="nex-label">Mission ID</label><input className="nex-input" value={opForm.missionId} onChange={e=>setOpForm({...opForm,missionId:e.target.value})} placeholder="OP-0004"/></div>
      <div className="nex-field"><label className="nex-label">Date</label><input className="nex-input" type="date" value={opForm.date} onChange={e=>setOpForm({...opForm,date:e.target.value})}/></div>
    </div>
    <div className="nex-field"><label className="nex-label">Operation Name</label><input className="nex-input" value={opForm.name} onChange={e=>setOpForm({...opForm,name:e.target.value})} placeholder="Operation [CODENAME]"/></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
      <div className="nex-field"><label className="nex-label">Theater / Location</label><input className="nex-input" value={opForm.theater} onChange={e=>setOpForm({...opForm,theater:e.target.value})} placeholder="Sector, Region, Orbit..."/></div>
      <div className="nex-field"><label className="nex-label">Commanding Officer</label><input className="nex-input" value={opForm.commandingOfficer} onChange={e=>setOpForm({...opForm,commandingOfficer:e.target.value})} placeholder="Rank Name"/></div>
    </div>
    <div className="nex-field">
      <label className="nex-label">Participating Soldiers ({opForm.soldiers.length} selected)</label>
      {opForm.soldiers.length>0&&<div className="ops-soldiers-grid" style={{marginBottom:8}}>{opForm.soldiers.map(s=><span key={s} className="ops-soldier-chip" style={{cursor:"pointer"}} onClick={()=>toggleSoldier(s)}>⚔ {s} ✕</span>)}</div>}
      <input className="nex-input" value={soldierSearch} onChange={e=>setSoldierSearch(e.target.value)} placeholder="Search roster..." style={{marginBottom:4}}/>
      <div className="soldier-picker">
        {filteredSoldiers.length===0&&<div style={{padding:"12px 14px",fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--muted)"}}>No members found</div>}
        {filteredSoldiers.map(m=>{const rank=getRankById(m.rankId);const sel=opForm.soldiers.includes(m.name);return(<div key={m.id} className={`soldier-picker-row${sel?" selected":""}`} onClick={()=>toggleSoldier(m.name)}><input type="checkbox" checked={sel} onChange={()=>{}} style={{flexShrink:0}}/><span className="nex-code" style={{borderColor:tierColor(m.rankId)+"55",fontSize:9,minWidth:40,padding:"1px 5px"}}>{rank?.code}</span><span style={{flex:1,fontFamily:"'Orbitron',monospace",fontSize:12,color:sel?"var(--purple)":"var(--text)"}}>{m.name}</span><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--muted)"}}>{m.slName}</span></div>);})}
      </div>
    </div>
    <div className="nex-field"><label className="nex-label">Objective</label><textarea className="nex-input" value={opForm.objective} onChange={e=>setOpForm({...opForm,objective:e.target.value})} placeholder="Mission parameters and strategic objectives..."/></div>
    <div className="nex-field"><label className="nex-label">Outcome / After-Action Report</label><textarea className="nex-input" value={opForm.outcome} onChange={e=>setOpForm({...opForm,outcome:e.target.value})} placeholder="Results, debrief, after-action report..."/></div>
    <div className="nex-field"><label className="nex-label">Notes</label><input className="nex-input" value={opForm.notes} onChange={e=>setOpForm({...opForm,notes:e.target.value})} placeholder="Command-level notes..."/></div>
    <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><button className="nex-btn nex-btn-dn" onClick={onClose}>ABORT</button><button className="nex-btn nex-btn-gold" onClick={saveOp}>{editOp?"SAVE CHANGES":"REGISTER OPERATION"}</button></div>
  </div></div>);

  if(!auth) return(<div className="nex-app"><FontLoader/><LoginPage onLogin={u=>{const found=users.find(x=>x.username===u.username);handleLogin(found||u);}} users={users} setUsers={setUsers}/></div>);

  const tickerItems=["NEXYIUM ORDER COMMAND NETWORK","TERRA: ACTIVE","AERO: ACTIVE","TEMPLARII: STANDBY","SYSTEM: ONLINE",`▲ THREAT LEVEL: ${threatLevel.toUpperCase()}`,`OPS LOGGED: ${opStats.total}`,`RECON: ${recon.length}`,`BANS: ${bans.filter(b=>b.status==="ACTIVE").length}`,`OPERATOR: ${auth.display.toUpperCase()}`];
  const TABS=[
    ...(canCommand?[["command","00","👑 COMMAND"]]:[]),
    ["ranks","01","🏅 RANKS"],["legions","02","🗺️ LEGIONS"],["awards","03","🎖️ AWARDS"],["roster","04","👥 ROSTER"],["ops","05","⚔️ COMBAT OPS"],
    ...(canTraining||auth?.role==="nco"?[["training","06","🎓 TRAINING"]]:[]),
    ...(canBan||auth?.role==="nco"?[["bans","07","⛔ BAN REPORTS"]]:[]),
    ...(isAdmin?[["dbadmin","08","⚙ DB ADMIN"]]:[]),
  ];

  return(<div className="nex-app">
    <FontLoader/><div className="scanline"/>
    <header className="nex-header">
      <div className="nex-logo"><div className="nex-logo-icon">⚜️</div><div><div className="nex-title">THE NEXYIUM ORDER</div><div className="nex-subtitle">IMPERIAL COMMAND DATABASE // v4.5</div></div></div>
      <div className="nex-ticker"><div className="nex-ticker-inner">{[...tickerItems,...tickerItems].map((t,i)=>(<span key={i} style={t.includes("THREAT LEVEL")&&threatLevel!=="Alpha"?{color:tl.color,fontWeight:700}:{}}>◈ <span>{t}</span> &nbsp;</span>))}</div></div>
      <div className="nex-stats">
        <div className="nex-stat"><span className="nex-stat-val" style={{color:"#3aaa5a"}}>{stats.terra}</span><span className="nex-stat-lbl">Terra</span></div>
        <div className="nex-stat"><span className="nex-stat-val" style={{color:"#2a5aaa"}}>{stats.aero}</span><span className="nex-stat-lbl">Aero</span></div>
        <div className="nex-stat"><span className="nex-stat-val" style={{color:"#9b4dff"}}>{stats.templ}</span><span className="nex-stat-lbl">Templ.</span></div>
        <div className="nex-stat"><span className="nex-stat-val" style={{color:tl.color,animation:threatLevel==="Omega"?"threat-pulse 1s ease-in-out infinite":"none"}}>{threatLevel.toUpperCase()}</span><span className="nex-stat-lbl">Threat</span></div>
        <div className="nex-stat"><span className="nex-stat-val">{stats.total}</span><span className="nex-stat-lbl">Total</span></div>
      </div>
      <div style={{flexShrink:0,paddingLeft:12}}>
        <div className={`user-chip ${auth.badge}`} style={{borderColor:isAdmin?"rgba(240,192,64,0.5)":isOfficer?"rgba(155,77,255,0.4)":isDoctrina?"rgba(255,140,0,0.45)":"rgba(42,26,74,0.8)"}} onClick={handleLogout} title="Click to log out">
          <span>{auth.display}</span><span className={`login-role-badge ${auth.badge}`}>{auth.badgeTxt}</span><span style={{fontSize:9,opacity:0.5}}>⏻</span>
        </div>
      </div>
    </header>
    <nav className="nex-tabs">{TABS.map(([v,n,lbl])=>(<button key={v} className={`nex-tab${tab===v?" active":""}`} data-num={n} onClick={()=>setTab(v)}>{lbl}</button>))}</nav>

    <main className="nex-body">
      {tab==="command"&&canCommand&&<CommandPage members={members} ops={ops} training={training} bans={bans} users={users} auth={auth} threatLevel={threatLevel} setThreatLevel={setThreatLevel} addLog={addLog} recon={recon}/>}

      {tab==="ranks"&&<div><div className="nex-hud-line"><span>RANK STRUCTURE // {allRanks.length} CLASSIFICATIONS</span></div>
        {TIERS.filter(t=>!t.isTemplarii).map(tier=>{const isCmd=tier.name==="Command Tier";const emp=isCmd?tier.ranks.find(r=>r.id==="E1"):null;const display=isCmd?tier.ranks.filter(r=>r.id!=="E1"):tier.ranks;return(<div key={tier.name} className="nex-panel"><div className="nex-panel-hdr" style={{borderLeft:`3px solid ${tier.color}`}}><div className="nex-hdr-label"><span style={{color:tier.color}}>{tier.name.toUpperCase()}</span></div><span className="nex-hdr-badge">{tier.ranks.length} UNITS</span></div>{display.map((rank,i)=>(<div key={rank.id} className={`nex-row${i%2===1?" dark":""}`}><span className="nex-code" style={{borderColor:tier.color+"55"}}>{rank.code}</span><span className="nex-rank-name">{rank.title}</span>{rank.note&&<span className="nex-rank-note">// {rank.note}</span>}</div>))}{isCmd&&emp&&templTier&&(<div className="nex-templ-group"><div className="nex-templ-group-hdr"><span>👑⚜️</span> EMPERIAS & TEMPLARII GUARD</div><div className="nex-row" style={{background:"linear-gradient(90deg,rgba(155,77,255,0.08),transparent)",borderLeft:"2px solid #9b4dff"}}><span className="nex-code" style={{borderColor:"#c0902066",color:"#f0c040"}}>{emp.code}</span><div style={{flex:1}}><div style={{fontFamily:"'Orbitron',monospace",fontSize:14,fontWeight:700,color:"#f0c040"}}>{emp.title}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#9b4dff",letterSpacing:2,marginTop:2}}>⚜️ HOLY KNIGHT</div></div></div><div style={{display:"flex",alignItems:"center",gap:8,padding:"5px 18px",background:"rgba(10,5,20,0.5)"}}><div style={{flex:1,height:1,background:"linear-gradient(90deg,#3a1a5a,transparent)"}}/><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"#5a1aaa",letterSpacing:2}}>⚜️ TEMPLARII GUARD</span><div style={{flex:1,height:1,background:"linear-gradient(270deg,#3a1a5a,transparent)"}}/></div>{templTier.ranks.map((rank,i)=>(<div key={rank.id} className={`nex-row${i%2===1?" dark":""}`}><span className="nex-code" style={{borderColor:"#9b4dff55"}}>{rank.code}</span><span className="nex-rank-name">{rank.title}</span>{rank.note&&<span className="nex-rank-note">// {rank.note}</span>}</div>))}</div>)}</div>);})}
      </div>}

      {tab==="legions"&&<div><div className="nex-subnav">{[["legions","#f0c040","⚔️ COMBAT LEGIONS"],["divisions","#9b4dff","🏛️ SUPPORT LEGIONS"],["specialops","#ff4444","⚜️ SPECIALIZED"]].map(([v,c,lbl])=>(<button key={v} className="nex-pill" style={{borderColor:legionView===v?c:"#2a1a4a",color:legionView===v?c:"#6a5a8a",background:legionView===v?`${c}18`:"transparent"}} onClick={()=>setLegionView(v)}>{lbl}</button>))}</div>
        {legionView==="legions"&&LEGIONS.map(l=><LegionCard key={l.id} entity={l} memberCount={members.filter(m=>(m.legionIds||[]).includes(l.id)).length}/>)}
        {legionView==="divisions"&&DIVISIONS.map(d=><LegionCard key={d.id} entity={d} memberCount={members.filter(m=>(m.divisionIds||[]).includes(d.id)).length}/>)}
        {legionView==="specialops"&&<div><div className="nex-legion-card" style={{borderLeftColor:"#9b4dff",marginBottom:16,background:"linear-gradient(135deg,#0e0a1e,#07050f)"}}><div className="nex-legion-hdr"><div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16}}><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}><span style={{fontSize:32,filter:"drop-shadow(0 0 10px #9b4dff)"}}>⚜️</span><div><div className="nex-legion-title" style={{color:"#c8aaff"}}>{SPECIAL_OPS.name}</div><div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,letterSpacing:2,marginTop:4,color:"#9b4dff"}}>{SPECIAL_OPS.tagline}</div></div></div><div style={{fontSize:13,color:"#8a8090",lineHeight:1.7,marginTop:10}}>{SPECIAL_OPS.description}</div></div><div className="nex-legion-count" style={{borderColor:"#9b4dff55",color:"#9b4dff"}}><div style={{fontSize:10,fontFamily:"'Share Tech Mono',monospace",letterSpacing:2,color:"#5a3a7a",marginBottom:2}}>KNIGHTS</div>{members.filter(m=>isTemplarii(m.rankId)).length}</div></div></div><div className="nex-branches"><div className="nex-section-label">Knight Ranks</div><div style={{marginTop:12,border:"1px solid rgba(155,77,255,0.3)"}}>{templTier.ranks.map((rank,i)=>(<div key={rank.id} className={`nex-row${i%2===1?" dark":""}`}><span className="nex-code" style={{borderColor:"#9b4dff55"}}>{rank.code}</span><span className="nex-rank-name">{rank.title}</span>{rank.note&&<span className="nex-rank-note">// {rank.note}</span>}</div>))}</div></div></div></div>}
      </div>}

      {tab==="awards"&&<div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><div className="nex-hud-line" style={{flex:1,marginBottom:0,marginRight:16}}><span>{awards.length} ACTIVE CITATIONS</span></div>{canWrite&&<button className="nex-btn nex-btn-primary" onClick={()=>setShowAddA(true)}>+ NEW AWARD</button>}</div>{awards.map(a=>{const isK=a.tier==="Templarii — Emperias' Guard";return(<div key={a.id} className="nex-award-card" style={{borderColor:isK?"rgba(155,77,255,0.3)":"rgba(42,26,74,0.8)",background:isK?"linear-gradient(135deg,#0e0a1e,#07050f)":"linear-gradient(135deg,#0d0a1a,#07050f)"}}><div className="nex-award-icon" style={{borderColor:isK?"#9b4dff":"#00e5ff",background:isK?"rgba(155,77,255,0.1)":"rgba(0,229,255,0.05)",color:isK?"#9b4dff":"#00e5ff"}}>{isK?"⚜️":"◈"}</div><div style={{flex:1}}><div className="nex-award-name" style={{color:isK?"#c8aaff":"var(--text)"}}>{a.name}</div><div className="nex-award-meta">{a.abbr&&<span className="nex-tag">[{a.abbr}]</span>}<span className="nex-tag" style={{color:isK?"#9b4dff":"#7070aa"}}>{a.tier}</span></div><div className="nex-award-desc">{a.description}</div></div>{canWrite&&<button className="nex-btn nex-btn-del" onClick={()=>delAward(a.id)}>✕</button>}</div>);})}</div>}

      {tab==="roster"&&<div><div className="nex-search-row"><input className="nex-input" placeholder="// SEARCH DESIGNATION OR SL IDENT..." value={search} onChange={e=>setSearch(e.target.value)}/>{canWrite&&<button className="nex-btn nex-btn-gold" onClick={()=>setShowAddM(true)}>+ ENLIST</button>}</div><div className="nex-filters">{[["all","ALL","#f0c040"],["terrestrialis","🛡️ TERRA","#3aaa5a"],["peditatus","⚔️ PEDITATUS","#2a7a3a"],["machinari","⚙️ MACHINARI","#4a7a2a"],["aeronautica","✈️ AERO","#2a5aaa"],["aerarii","🌤️ AERARII","#1a4a9a"],["navalis","🚀 NAVALIS","#1a2a7a"],["templarii","⚜️ TEMPLARII","#9b4dff"],["magister_militum","📜 MAGISTER","#aa7a1a"],["doctrina_div","🎓 DOCTRINA","#ff8c00"],["infrastructura","🏛️ INFRA","#7a4a2a"],["arbites","⚖️ ARBITES","#6a2a1a"],["artificium","🔬 ARTIFICIUM","#1a3a5a"],["judicator","📋 JUDICATOR","#3a2a5a"],["diplomatia","🕊️ DIPLOMATIA","#1a5a4a"]].map(([v,lbl,c])=>(<button key={v} className={`nex-filter${rFilter===v?" active":""}`} style={rFilter===v?{borderColor:c,color:c,background:`${c}18`}:{}} onClick={()=>setRFilter(v)}>{lbl}</button>))}</div>{filtered().length===0&&<div className="nex-empty">// NO RECORDS FOUND //</div>}{filtered().map(m=><MemberCard key={m.id} m={m}/>)}</div>}

      {tab==="ops"&&<div>
        {/* Sub-nav */}
        <div style={{display:"flex",gap:8,marginBottom:24}}>
          {[["ops","⚔️ OPERATIONS"],["recon","🔍 RECON REPORTS"]].map(([v,lbl])=>(<button key={v} className="nex-pill" style={{borderColor:opsSubTab===v?"var(--gold)":"var(--border)",color:opsSubTab===v?"var(--gold)":"var(--muted)",background:opsSubTab===v?"rgba(240,192,64,0.08)":"transparent"}} onClick={()=>setOpsSubTab(v)}>{lbl}</button>))}
          <div style={{flex:1}}/>
          {canWrite&&opsSubTab==="ops"&&<button className="nex-btn nex-btn-gold" onClick={()=>{setOpForm(BLANK_OP);setEditOp(null);setSoldierSearch("");setShowAddOp(true);}}>◉ LOG OPERATION</button>}
          {canWrite&&opsSubTab==="recon"&&<button className="nex-btn nex-btn-orange" onClick={()=>{setReconForm(BLANK_RECON);setEditRecon(null);setShowAddRecon(true);}}>🔍 FILE RECON REPORT</button>}
        </div>

        {opsSubTab==="ops"&&<>
          <div className="ops-stat-grid">
            <div className="ops-stat-card s-total"><div className="ops-stat-val" style={{color:"var(--gold)"}}>{opStats.total}</div><div className="ops-stat-lbl">Total Operations</div></div>
            <div className="ops-stat-card s-done"><div className="ops-stat-val" style={{color:"var(--green)"}}>{opStats.withAAR}</div><div className="ops-stat-lbl">AAR Filed</div></div>
            <div className="ops-stat-card s-pending"><div className="ops-stat-val" style={{color:"var(--cyan)"}}>{opStats.noAAR}</div><div className="ops-stat-lbl">Pending AAR</div></div>
            <div className="ops-stat-card s-soldiers"><div className="ops-stat-val" style={{color:"var(--purple)"}}>{opStats.soldiers}</div><div className="ops-stat-lbl">Soldier Deployments</div></div>
          </div>
          {ops.length===0&&<div className="nex-empty">// NO OPERATIONS ON RECORD //</div>}
          {[...ops].reverse().map(op=><OpCard key={op.id} op={op}/>)}
        </>}

        {opsSubTab==="recon"&&<>
          <div className="ops-stat-grid">
            <div className="ops-stat-card s-total"><div className="ops-stat-val" style={{color:"var(--gold)"}}>{recon.length}</div><div className="ops-stat-lbl">Total Reports</div></div>
            <div className="ops-stat-card s-done"><div className="ops-stat-val" style={{color:"var(--green)"}}>{recon.filter(r=>r.status==="FILED").length}</div><div className="ops-stat-lbl">Filed</div></div>
            <div className="ops-stat-card s-recon"><div className="ops-stat-val" style={{color:"#ff8c00"}}>{recon.filter(r=>r.threatAssessment==="High"||r.threatAssessment==="Critical").length}</div><div className="ops-stat-lbl">High+ Threat</div></div>
            <div className="ops-stat-card s-soldiers"><div className="ops-stat-val" style={{color:"var(--purple)"}}>{recon.filter(r=>r.status==="CLASSIFIED").length}</div><div className="ops-stat-lbl">Classified</div></div>
          </div>
          {recon.length===0&&<div className="nex-empty">// NO RECON REPORTS //</div>}
          {[...recon].reverse().map(r=><ReconCard key={r.id} r={r}/>)}
        </>}
      </div>}

      {tab==="training"&&<TrainingPage training={training} setTraining={setTraining} auth={auth} addLog={addLog} canWrite={canTraining}/>}
      {tab==="bans"&&<BanPage bans={bans} setBans={setBans} auth={auth} addLog={addLog} canIssue={canBan}/>}
      {tab==="dbadmin"&&isAdmin&&<DBAdminPage members={members} setMembers={setMembers} awards={awards} setAwards={setAwards} ops={ops} setOps={setOps} recon={recon} setRecon={setRecon} training={training} setTraining={setTraining} bans={bans} setBans={setBans} addLog={addLog} logs={auditLogs} users={users} setUsers={setUsers} currentUser={auth}/>}
    </main>

    {showAddOp&&<OpFormModal onClose={()=>{setShowAddOp(false);setEditOp(null);setOpForm(BLANK_OP);setSoldierSearch("");}}/>}
    {showAddRecon&&<ReconFormModal onClose={()=>{setShowAddRecon(false);setEditRecon(null);setReconForm(BLANK_RECON);}}/>}

    {showAddM&&<div className="nex-overlay" onClick={()=>setShowAddM(false)}><div className="nex-modal" onClick={e=>e.stopPropagation()}><div className="nex-modal-title" style={{color:"#f0c040"}}>◈ ENLIST NEW OPERATIVE</div><MemberFormFields form={newM} setForm={setNewM}/><div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><button className="nex-btn nex-btn-dn" onClick={()=>setShowAddM(false)}>ABORT</button><button className="nex-btn nex-btn-gold" onClick={addMember}>CONFIRM ENLISTMENT</button></div></div></div>}

    {editMember&&<div className="nex-overlay" onClick={()=>setEditMember(null)}><div className="nex-modal" onClick={e=>e.stopPropagation()}><div className="nex-modal-title" style={{color:isTemplarii(editMember.rankId)?"#c8aaff":"#f0c040"}}>{isTemplarii(editMember.rankId)?"⚜️ MODIFY KNIGHT":"✏ MODIFY OPERATIVE"}</div><MemberFormFields form={editMember} setForm={f=>{setEditMember(f);updMember(editMember.id,f);}}/><div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}><button className="nex-btn nex-btn-gold" onClick={()=>setEditMember(null)}>SAVE & CLOSE</button></div></div></div>}

    {showAddA&&<div className="nex-overlay" onClick={()=>setShowAddA(false)}><div className="nex-modal" onClick={e=>e.stopPropagation()}><div className="nex-modal-title" style={{color:"#f0c040"}}>◈ CREATE NEW CITATION</div>{[["CITATION NAME","name"],["ABBREVIATION","abbr"],["DESCRIPTION","description"]].map(([lbl,key])=>(<div key={key} className="nex-field"><label className="nex-label">{lbl}</label><input className="nex-input" value={newA[key]} onChange={e=>setNewA({...newA,[key]:e.target.value})}/></div>))}<div className="nex-field"><label className="nex-label">ELIGIBLE TIER</label><select className="nex-input" value={newA.tier} onChange={e=>setNewA({...newA,tier:e.target.value})}><option value="All">All Tiers</option>{TIERS.map(t=><option key={t.name} value={t.name}>{t.isTemplarii?"⚜️ ":""}{t.name}</option>)}</select></div><div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><button className="nex-btn nex-btn-dn" onClick={()=>setShowAddA(false)}>ABORT</button><button className="nex-btn nex-btn-gold" onClick={addAward}>REGISTER CITATION</button></div></div></div>}
  </div>);
}
