const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1366,height:820,autoHideMenuBar:true});w.loadFile('www/index.html');});
app.on('window-all-closed',()=>app.quit());
