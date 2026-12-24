"""Maakt ../index.html uit bron.html en trucs.txt. Draai: python3 bron/bouw.py"""
import re
from pathlib import Path
b = Path(__file__).parent
lees = lambda n: (b / n).read_text(encoding='utf-8')
h = lees('bron.html').replace('@@DATA@@', lees('trucs.txt'))
h = re.sub(r'<link href="https://fonts.googleapis[^>]*>', lambda m: lees('kop.html'), h)
h = re.sub(r'<meta name="claude:search"[^>]*>\n', '', h)
h = h.replace('<style>', '<style>\n' + lees('letters.css'), 1)
h = h.replace('</body></html>', "<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});</script>\n</body></html>")
(b.parent / 'index.html').write_text(h, encoding='utf-8')
