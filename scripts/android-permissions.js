// npx cap add android-дан кейін бір рет іске қосыңыз: камера мен интернет рұқсаттарын қосады
const fs=require("fs"),p="android/app/src/main/AndroidManifest.xml";
if(!fs.existsSync(p)){console.error("Алдымен: npx cap add android");process.exit(1);}
let x=fs.readFileSync(p,"utf8");
for(const perm of ["android.permission.CAMERA","android.permission.INTERNET"]){
  if(!x.includes(perm)) x=x.replace("</manifest>",`    <uses-permission android:name="${perm}" />\n</manifest>`);
}
fs.writeFileSync(p,x);console.log("OK: рұқсаттар қосылды");
