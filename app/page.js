const DOWNLOAD = "https://cdn.modrinth.com/data/xDGFzhn5/versions/xTqzcEYi/PluginInstaller-1.0.0.jar?mr_download_reason=standalone&mr_game_version=26.4.1&mr_loader=paper";
const SOCIALS = [
  ["GitHub", "https://github.com/Its2Pawan"], ["GitHub ALLAY-XD-20", "https://github.com/ALLAY-XD-20"],
  ["Portfolio", "https://www.its2pawan.online"], ["Modrinth", "https://modrinth.com/user/Pawan"],
  ["Instagram", "https://instagram.com/its2pawan"], ["YouTube", "https://youtube.com/@Its2Pawan"],
  ["Discord", "https://discord.com/users/allay_gaming_x"], ["dev.to", "https://dev.to/its2pawan"],
  ["Hashnode", "https://its2pawan.hashnode.dev"], ["Medium", "https://medium.com/@Its2Pawan"],
  ["Twitch", "https://twitch.tv/its2pawan"], ["Kaggle", "https://kaggle.com/its2pawan"],
  ["Product Hunt", "https://producthunt.com/@its2pawan"], ["Quora Space", "https://its2pawan.quora.com"],
  ["itch.io", "https://its2pawan.itch.io"], ["Email", "mailto:its2pawan.offical@gmail.com"],
];
const css = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#0a0c0e;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:#1bd96a;text-decoration:none;transition:.25s}a:hover{color:#5cff9d}
@keyframes rise{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.nav{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:50;display:flex;gap:6px;align-items:center;padding:8px;border-radius:999px;background:rgba(28,31,36,.55);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border:1px solid rgba(255,255,255,.14);box-shadow:0 18px 50px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.18);font-size:15px;white-space:nowrap}
.nav b{color:#fff;padding:8px 14px}.nav a{color:#e8e8ed;padding:9px 16px;border-radius:999px}
.nav a:hover{background:rgba(255,255,255,.12);color:#fff}
.nav .dl{background:#1bd96a;color:#07130b!important;font-weight:700}
.hero{min-height:92vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:150px 24px 80px;background:radial-gradient(1000px 560px at 50% -8%,rgba(27,217,106,.30),transparent 65%),radial-gradient(700px 420px at 85% 30%,rgba(27,217,106,.10),transparent 60%),#0a0c0e}
.hero>*{animation:rise .9s cubic-bezier(.22,1,.36,1) both}.hero p{animation-delay:.12s}.hero .cta{animation-delay:.24s}
.pill{display:inline-block;padding:8px 18px;border-radius:999px;background:rgba(27,217,106,.14);border:1px solid rgba(27,217,106,.4);color:#5cff9d;font-size:14px;font-weight:600;margin-bottom:26px}
.hero h1{font-size:clamp(54px,9.5vw,112px);letter-spacing:-.024em;line-height:1.0;margin:0;font-weight:800}
.hero h1 span{background:linear-gradient(92deg,#1bd96a,#8dffbe);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{font-size:clamp(19px,2.6vw,27px);color:#a7adb8;max-width:840px;margin:28px auto;line-height:1.5}
.btn{display:inline-block;background:#1bd96a;color:#07130b!important;font-weight:700;padding:17px 34px;border-radius:999px;font-size:18px;margin:6px;box-shadow:0 14px 36px rgba(27,217,106,.35);transition:.3s cubic-bezier(.22,1,.36,1)}
.btn:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 20px 44px rgba(27,217,106,.45)}
.btn2{display:inline-block;background:rgba(255,255,255,.08);backdrop-filter:blur(16px);color:#fff!important;padding:17px 34px;border-radius:999px;font-size:18px;margin:6px;border:1px solid rgba(255,255,255,.18);transition:.3s}
.btn2:hover{background:rgba(255,255,255,.16);transform:translateY(-3px)}
.term{margin:54px auto 0;max-width:680px;width:100%;text-align:left;background:rgba(16,18,22,.78);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.13);border-radius:24px;padding:24px 28px;box-shadow:0 30px 70px rgba(0,0,0,.5);animation:floaty 7s ease-in-out infinite;font-family:ui-monospace,Menlo,monospace;font-size:16px;line-height:1.9;color:#d7ffe4}
.term .dot{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:8px}
.wrap{max-width:1000px;margin:auto;padding:20px 24px 90px}
.card{background:linear-gradient(160deg,rgba(255,255,255,.055),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.10);border-radius:32px;padding:42px;margin:28px 0;box-shadow:0 24px 60px rgba(0,0,0,.35);transition:.35s cubic-bezier(.22,1,.36,1)}
.card:hover{transform:translateY(-4px);border-color:rgba(27,217,106,.35)}
h2{font-size:clamp(34px,5vw,54px);letter-spacing:-.02em;margin:0 0 18px}h3{font-size:24px;margin:30px 0 10px}
p,li{font-size:18px;line-height:1.68;color:#c9ced8}
code{background:rgba(27,217,106,.10);border:1px solid rgba(27,217,106,.25);border-radius:9px;padding:3px 9px;color:#7dffb0;font-size:16px}
pre{background:#07090b;border:1px solid rgba(255,255,255,.10);border-radius:20px;padding:24px;overflow:auto;color:#d7ffe4;font-size:16px;line-height:1.65}
table{width:100%;border-collapse:collapse;font-size:16px;table-layout:fixed;word-break:break-word}td,th{border-bottom:1px solid rgba(255,255,255,.09);padding:15px;text-align:left;color:#c9ced8}
footer{background:#060708;padding:70px 24px;text-align:center;color:#8b919d;border-top:1px solid rgba(255,255,255,.07)}
footer .links{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:920px;margin:26px auto}
footer .links a{padding:9px 18px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);color:#e8e8ed}
footer .links a:hover{background:rgba(27,217,106,.16);border-color:rgba(27,217,106,.45);color:#fff}
@media(max-width:640px){.nav{font-size:13.5px;max-width:96vw;overflow-x:auto}.nav b{display:none}.card{padding:26px 20px;border-radius:24px}.wrap{padding:10px 14px 70px}.hero{padding-top:120px}code{white-space:normal;word-break:break-all}td,th{padding:11px 8px;font-size:15px}pre{font-size:14px;padding:18px}p,li{font-size:17px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

/* every-device pass */
html,body{overflow-x:hidden;max-width:100%}
img,pre,table{max-width:100%}
.wrap{width:min(1000px,100%)}
.card{overflow-wrap:anywhere}
pre{white-space:pre-wrap;word-break:break-word}
@media(max-width:900px){.hero h1{font-size:clamp(44px,10vw,76px)}.card{padding:34px 28px}}
@media(max-width:640px){
 .nav{left:8px;right:8px;transform:none;justify-content:flex-start;overflow-x:auto;scrollbar-width:none}
 .nav::-webkit-scrollbar{display:none}
 .hero{min-height:auto;padding:118px 16px 56px}
 .hero h1{font-size:clamp(38px,11.5vw,54px)}
 .hero p{font-size:18px}
 .btn,.btn2{display:block;width:min(340px,100%);margin:8px auto;text-align:center}
 .term{font-size:14px;padding:18px;border-radius:18px}
 table,tbody,tr,td,th{display:block;width:100%}
 thead{display:none}tr{border-bottom:1px solid rgba(255,255,255,.09);padding:10px 0}
 td,th{border:none;padding:5px 0}
 footer .links a{font-size:14px;padding:8px 14px}
}
@media(max-width:380px){.hero h1{font-size:36px}h2{font-size:30px}.card{padding:22px 16px}.nav a{padding:8px 11px}}
@media(min-width:1600px){.wrap{max-width:1120px}.hero h1{font-size:124px}}
`;
export default function Page() {
  return (<main>
    <style>{css}</style>
    <nav className="nav"><b>PluginInstaller</b><a href="#install">Install</a><a href="#usage">Usage</a><a href="#agents">Agents</a><a className="dl" href={DOWNLOAD}>Download</a></nav>
    <section className="hero">
      <span className="pill">Paper 26.4.1 · Version 1.0.0 · Free</span>
      <h1>Install plugins.<br /><span>From console.</span></h1>
      <p>PluginInstaller by Pawan Kumar (Its2Pawan) downloads and enables Paper/Bukkit plugins with one console command — by Modrinth slug or direct JAR URL. Made for server owners and AI agents managing Minecraft servers.</p>
      <div className="cta"><a className="btn" href={DOWNLOAD}>Download PluginInstaller 1.0.0</a><a className="btn2" href="#usage">Read the docs</a></div>
      <div className="term"><span className="dot" style={{background:"#ff5f57"}}></span><span className="dot" style={{background:"#febc2e"}}></span><span className="dot" style={{background:"#28c840"}}></span><br/>&gt; plugininstall gsit<br/>Downloading GSit-3.9.0.jar...<br/><span style={{color:"#1bd96a"}}>Installed and enabled GSit v3.9.0</span></div>
    </section>
    <div className="wrap">
      <section className="card" id="install"><h2>Install</h2>
        <ol>
          <li>Download <a href={DOWNLOAD}>PluginInstaller-1.0.0.jar</a> from Modrinth CDN.</li>
          <li>Put the JAR in your server <code>plugins/</code> folder.</li>
          <li>Restart the server. Console shows: <code>PluginInstaller ready</code></li>
          <li>Run installs from console or as OP in game.</li>
        </ol>
      </section>
      <section className="card" id="usage"><h2>Usage</h2>
        <h3>Install from Modrinth slug</h3>
        <pre>{`plugininstall luckperms
plugininstall placeholderapi
plugininstall essentialsx
plugininstall gsit`}</pre>
        <p>The slug is the last part of a Modrinth project URL. Example: modrinth.com/plugin/<b>gsit</b> → <code>plugininstall gsit</code>. PluginInstaller picks the latest Paper/Bukkit/Spigot file, downloads it into <code>plugins/</code>, loads it and enables it.</p>
        <h3>Install from direct JAR URL</h3>
        <pre>{`plugininstall https://example.com/MyPlugin.jar`}</pre>
        <p>Use this for plugins not on Modrinth, like ProtocolLib or AuthMe release JARs.</p>
        <h3>Permissions</h3>
        <table><tbody>
          <tr><th>Permission</th><th>Default</th><th>Use</th></tr>
          <tr><td><code>plugininstaller.install</code></td><td>OP</td><td>Run /plugininstall</td></tr>
        </tbody></table>
        <p>Console always has access. Never give this permission to normal players — installing a plugin is full server control.</p>
        <h3>Notes</h3>
        <ul>
          <li>If a plugin fails to hot-load, it is still downloaded — restart the server to enable it.</li>
          <li>Do not install a plugin that is already running; duplicate JARs cause ambiguous plugin errors. Check with <code>plugins</code> first, restart after updates.</li>
          <li>Some plugins need dependencies or a restart for config generation.</li>
          <li>Only install plugins from sources you trust.</li>
        </ul>
      </section>
      <section className="card" id="agents"><h2>For AI agents</h2>
        <p>Agents managing a Minecraft server can use PluginInstaller as the install primitive: check <code>plugins</code>, install missing plugins by slug, restart once, verify all plugins are green, then set permissions with LuckPerms.</p>
        <pre>{`plugins
plugininstall luckperms
plugininstall essentialsx
plugininstall gsit
restart
plugins
lp group default permission set essentials.msg true
lp group default permission set gsit.sit true`}</pre>
        <p>Machine-readable guide: <a href="/agent.md">/agent.md</a> · <a href="/robots.txt">robots.txt</a> · <a href="/sitemap.xml">sitemap.xml</a></p>
      </section>
      <section className="card"><h2>Example full setup</h2>
        <pre>{`plugininstall luckperms
plugininstall placeholderapi
plugininstall essentialsx
plugininstall worldedit
plugininstall worldguard
plugininstall viaversion
plugininstall viabackwards
plugininstall geyser
plugininstall floodgate
plugininstall gsit`}</pre>
        <p>Verified live on Paper 26.4.1 with 13 plugins enabled, including Geyser + Floodgate for Bedrock players on port 19132.</p>
      </section>
    </div>
    <footer>
      <h3 style={{color:"#fff"}}>Pawan Kumar (Its2Pawan) — Vibe Coder</h3>
      <div className="links">{SOCIALS.map(([n,u]) => <a key={n} href={u}>{n}</a>)}</div>
      <p>PluginInstaller © Its2Pawan · plugininstaller.its2pawan.online</p>
    </footer>
  </main>);
}
