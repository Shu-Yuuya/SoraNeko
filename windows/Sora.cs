using System;
using System.IO;
using System.IO.Compression;
using System.Diagnostics;
using System.Reflection;
using System.Windows.Forms;
using System.Collections.Generic;
[assembly:AssemblyTitle("Sora")]
[assembly:AssemblyProduct("Sora")]
[assembly:AssemblyVersion("2.2.0.0")]
class Sora {
 static string Extract(string folder) {
  Directory.CreateDirectory(folder);
  string file=Path.Combine(folder,"Sora.html"),temp=Path.Combine(folder,Guid.NewGuid().ToString("N")+".tmp");
  try {
   using(var src=Assembly.GetExecutingAssembly().GetManifestResourceStream("Sora.gz"))
   using(var zip=new GZipStream(src,CompressionMode.Decompress))
   using(var dest=new FileStream(temp,FileMode.CreateNew,FileAccess.Write))zip.CopyTo(dest);
   if(File.Exists(file)){
    using(var a=File.OpenRead(temp))using(var b=File.OpenRead(file))using(var sha=System.Security.Cryptography.SHA256.Create()){
     if(a.Length==b.Length&&Convert.ToBase64String(sha.ComputeHash(a))==Convert.ToBase64String(sha.ComputeHash(b)))return file;
    }
    File.Replace(temp,file,null);
   }else File.Move(temp,file);
   return file;
  } finally {if(File.Exists(temp))File.Delete(temp);}
 }
 static IEnumerable<string> Browsers(){
  foreach(var rel in new[]{@"Microsoft\Edge\Application\msedge.exe",@"Google\Chrome\Application\chrome.exe"})
   foreach(var root in new[]{Environment.GetEnvironmentVariable("ProgramW6432"),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)})
    if(!String.IsNullOrEmpty(root))yield return Path.Combine(root,rel);
 }
 [STAThread] static int Main(string[] args){
  try {
   bool verify=args.Length==1&&args[0]=="--extract";
   string dir=verify?AppDomain.CurrentDomain.BaseDirectory:Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SoraCat","Flip-2.2");
   string file=Extract(dir);
   if(verify)return 0;
   foreach(string browser in Browsers()){
    if(!File.Exists(browser))continue;
    try{
     Process.Start(new ProcessStartInfo(browser,"--app=\""+new Uri(file).AbsoluteUri+"\" --window-size=1040,800"){UseShellExecute=false,WorkingDirectory=Path.GetDirectoryName(browser)});
     return 0;
    }catch(System.ComponentModel.Win32Exception){}
   }
   Process.Start(new ProcessStartInfo(file){UseShellExecute=true});
   return 0;
  } catch(Exception ex){
   if(args.Length==0)MessageBox.Show("无法打开小空，请尝试用 Edge 或 Chrome 打开离线版 HTML。\n起動できません。Edge または Chrome で HTML 版を開いてください。\n"+ex.Message,"Sora");
   return 1;
  }
 }
}
