import os,re,shutil
R='/root/web/v2'; O=R+'/site'
HEAD='''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#131b21">
<meta property="og:image" content="/img/og.jpg">
<meta property="og:type" content="website">
<link rel="icon" href="/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800;900&family=Mulish:wght@400;600;700&display=swap">
<link rel="stylesheet" href="/styles.css">
<script defer src="/_vercel/insights/script.js"></script>'''
HD='''<header class="hd{OVER}" id="hd">
  <a class="hd-logo" href="/" aria-label="Areál Zastávka, úvod"><img src="/img/logo_white.png" alt="Areál Zastávka"></a>
  <button class="hd-menu" aria-label="Menu"><span></span></button>
  <nav aria-label="Hlavní navigace">
    <a href="/">Příběh</a><a href="/mapa.html">Mapa</a><a href="/plan.html">Plán do 2035</a><a href="/vize.html">Vize po 2035</a><a href="/analyza.html">Proč a pro koho</a>
  </nav>
</header>'''
FT='''<footer class="ft"><div class="wrap ft-in">
  <img src="/img/logo_white.png" alt="Areál Zastávka">
  <div><p>Vize a Plán rozvoje areálu Zastávka, Za Zastávkou 377, Praha – Dolní Měcholupy. Jeho součástí je Plán zefektivnění podle pachtovní smlouvy, který pachtýř podává městské části. Čísla jsou odhady v Kč bez DPH v cenách roku 2026, vizualizace a fotomontáže jsou ilustrační. Stav k 16. 12. 2026.</p>
  <a class="hist" href="/historie-03-2026/index.html">Historie diskuze 03/2026</a></div>
  <nav><a href="/">Příběh</a><a href="/mapa.html">Mapa</a><a href="/plan.html">Plán do 2035</a><a href="/vize.html">Vize po 2035</a><a href="/analyza.html">Proč a pro koho</a></nav>
</div></footer>
<script src="/data.js"></script><script src="/site.js"></script>'''
os.makedirs(O,exist_ok=True)
for f in os.listdir(R+'/pages'):
  s=open(R+'/pages/'+f).read()
  over=' hd-over' if 'data-over' in s.split('\n')[0] else ''
  s=s.replace('{{HEAD}}',HEAD).replace('{{HD}}',HD.replace('{OVER}',over)).replace('{{FT}}',FT)
  open(O+'/'+f,'w').write(s)
for f in ['styles.css','site.js','data.js']: shutil.copy(R+'/'+f,O+'/'+f)
if os.path.exists(O+'/img'): shutil.rmtree(O+'/img')
shutil.copytree(R+'/img',O+'/img')
print('ok',sorted(os.listdir(O)))
