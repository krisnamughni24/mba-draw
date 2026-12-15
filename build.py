"""Concatenate src/ parts into a single self-contained index.html (run: python3 build.py)."""
import os
ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
ORDER = ['a-core.js', 'b-shapes.js', 'c-stencils.js', 'd-interact.js', 'e-panels.js', 'e2-format.js',
         'f-logic.js', 'g-io.js', 'h-templates.js', 'h2-kb.js', 'h3-mba.js', 'h4-mk5.js', 'h5-catalog.js', 'h6-guide.js', 'h7-cases.js', 'i-landing.js', 'z-boot.js']
head = open(os.path.join(SRC, 'head.html'), encoding='utf-8').read().rstrip()
# landing page markup goes right before the hidden file inputs
MARK = '<input type="file" id="fileIn"'
assert head.count(MARK) == 1
head = head.replace(MARK, open(os.path.join(SRC, 'landing.html'), encoding='utf-8').read().rstrip() + '\n' + MARK)
js = '\n'.join(open(os.path.join(SRC, f), encoding='utf-8').read() for f in ORDER)
out = head + "\n<script>(()=>{'use strict';\n" + js + "\n})();</script>\n</body>\n</html>\n"
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html', len(out.encode('utf-8')), 'bytes')
