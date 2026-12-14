from pathlib import Path
from PIL import Image,ImageDraw
root=Path.cwd();icon=Image.open(root/'public/icons/icon-1024.png').convert('RGBA')
res=root/'android/app/src/main/res'
for density,n in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
 folder=res/f'mipmap-{density}'
 if not folder.exists():continue
 for name in ['ic_launcher.png','ic_launcher_round.png']:icon.resize((n,n),Image.Resampling.LANCZOS).save(folder/name,optimize=True)
 icon.resize((n*9//4,n*9//4),Image.Resampling.LANCZOS).save(folder/'ic_launcher_foreground.png',optimize=True)
for p in res.glob('**/splash.png'):
 old=Image.open(p);w,h=old.size;im=Image.new('RGB',(w,h),'#102e22');size=int(min(w,h)*.28);mark=icon.resize((size,size),Image.Resampling.LANCZOS);im.paste(mark,((w-size)//2,(h-size)//2),mark);im.save(p,optimize=True)
colors=res/'values/ic_launcher_background.xml';colors.write_text('<?xml version="1.0" encoding="utf-8"?><resources><color name="ic_launcher_background">#102e22</color></resources>',encoding='utf-8')
(res/'values/colors.xml').write_text('<?xml version="1.0" encoding="utf-8"?><resources><color name="colorPrimary">#102e22</color><color name="colorPrimaryDark">#102e22</color><color name="colorAccent">#40d43a</color></resources>',encoding='utf-8')
manifest=root/'android/app/src/main/AndroidManifest.xml';text=manifest.read_text(encoding='utf-8').replace('android:allowBackup="true"','android:allowBackup="false"');manifest.write_text(text,encoding='utf-8')
ios=root/'ios/App/App/Assets.xcassets';icon.convert('RGB').save(ios/'AppIcon.appiconset/AppIcon-512@2x.png',optimize=True)
for p in (ios/'Splash.imageset').glob('*.png'):
 old=Image.open(p);w,h=old.size;im=Image.new('RGB',(w,h),'#102e22');size=int(min(w,h)*.26);mark=icon.resize((size,size),Image.Resampling.LANCZOS);im.paste(mark,((w-size)//2,(h-size)//2),mark);im.save(p,optimize=True)
p=root/'ios/App/App/Info.plist';text=p.read_text(encoding='utf-8').replace('<string>en</string>','<string>fr</string>');p.write_text(text,encoding='utf-8')
print('Icônes et écrans de démarrage Android/iOS mis à la marque Teranga Talents.')
