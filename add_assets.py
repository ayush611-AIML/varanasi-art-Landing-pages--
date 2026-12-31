# Usage: python add_assets.py "path/to/your/tufted-tapestry-site"
import sys,shutil,glob,os
src=sys.argv[1]
for d in glob.glob('[0-9][0-9]-*'):
    for f in ('style.css','about.js','images/logo.png','images/banner.jpg','images/apple-touch-icon.png'):
        shutil.copy(os.path.join(src,f),os.path.join(d,f))
    print('done',d)
