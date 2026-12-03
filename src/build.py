import re
import os
D=os.path.dirname(os.path.abspath(__file__))
t=open(os.path.join(D,'template.html'),encoding='utf8').read()
js='\n'.join(open(os.path.join(D,f),encoding='utf8').read() for f in ['data.js','models.js','world.js','world2.js','world3.js','story2.js','story.js','lang_words.js','lang_words2.js','lang_alias.js','lang_story.js','lang_story2.js','lang_ui.js','lang_ui2.js']+sorted(f for f in os.listdir(D) if f.startswith('lang_x_'))+['i18n.js','engine.js','ui.js','actions.js'])
import sys,os
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html')
open(out,'w',encoding='utf8').write(t.replace('/*__GAME__*/',js))
print(len(t)+len(js))
