import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import path from 'node:path';
const env={...process.env};
if(process.platform==='win32'){
 const directories=[path.join(env.ProgramFiles||'C:/Program Files','Microsoft'),path.join(env.LOCALAPPDATA||'','TerangaTools/JDK21/PFiles64/Microsoft')];
 const candidates=directories.flatMap(dir=>existsSync(dir)?readdirSync(dir).filter(p=>p.startsWith('jdk-21')).map(p=>path.join(dir,p)):[]);
 candidates.push(path.join(env.ProgramFiles||'C:/Program Files','Android/Android Studio/jbr'));
 if(!env.JAVA_HOME||!existsSync(path.join(env.JAVA_HOME,'bin/java.exe')))env.JAVA_HOME=candidates.find(p=>existsSync(path.join(p,'bin/java.exe')));
 env.ANDROID_HOME ||= path.join(env.LOCALAPPDATA||'','Android/Sdk');
 env.JAVA_TOOL_OPTIONS=`${env.JAVA_TOOL_OPTIONS||''} -Djava.net.preferIPv4Stack=true`.trim();
}
if(!existsSync('android/gradlew')){console.error('Projet Android absent. Exécuter npx cap add android.');process.exit(1)}
const result=spawnSync(process.platform==='win32'?'gradlew.bat':'./gradlew',['assembleDebug','--console=plain'],{cwd:'android',stdio:'inherit',shell:process.platform==='win32',env});
if(result.error){console.error('Compilation Android indisponible : installer un JDK 21 et le SDK Android.');process.exit(1)}
if(result.status===0){mkdirSync('releases',{recursive:true});copyFileSync('android/app/build/outputs/apk/debug/app-debug.apk','releases/Teranga-Talents-demo.apk');console.log('APK installable : releases/Teranga-Talents-demo.apk')}
process.exit(result.status??1);
