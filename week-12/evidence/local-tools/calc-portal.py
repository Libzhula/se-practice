from pathlib import Path
import os,sys,subprocess,tempfile,time,json,urllib.parse,shutil
import uno,gi
gi.require_version('Gio','2.0')
from gi.repository import Gio,GLib
from com.sun.star.beans import PropertyValue
kind=sys.argv[1];source=Path(sys.argv[2]).resolve();out=Path(tempfile.mkdtemp(prefix='csci-portal-'+kind+'-',dir='/tmp'));profile=out/'profile';profile.mkdir();pipe='csci_portal_'+str(os.getpid())
proc=subprocess.Popen(['libreoffice','-env:UserInstallation='+profile.as_uri(),'--norestore','--nodefault','--nofirststartwizard','--accept=pipe,name='+pipe+';urp;StarOffice.ComponentContext'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,env={**os.environ,'SAL_USE_VCLPLUGIN':'gtk3'})
ctx=uno.getComponentContext();res=ctx.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver',ctx)
remote=None
for _ in range(60):
 try:remote=res.resolve('uno:pipe,name='+pipe+';urp;StarOffice.ComponentContext');break
 except Exception:time.sleep(.25)
if remote is None:raise RuntimeError('UNO did not connect')
desktop=remote.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop',remote)
def prop(n,v):p=PropertyValue();p.Name=n;p.Value=v;return p
doc=desktop.loadComponentFromURL(source.as_uri(),'_blank',0,(prop('Hidden',False),prop('ReadOnly',True),prop('MacroExecutionMode',0),prop('UpdateDocMode',0)))
try:doc.getCurrentController().Frame.activate()
except Exception:pass
bus=Gio.bus_get_sync(Gio.BusType.SESSION,None);loop=GLib.MainLoop();state={'scope':'real user-selected desktop screenshot via supported Screenshot portal','source':str(source),'candidate':str(out/'calc-window.png'),'status':'NOT RUN'};handle=[None]
def response(connection,sender,path,interface,signal,parameters,data):
 if handle[0] is not None and path!=handle[0]:return
 code,results=parameters.unpack();state['portal_response']=code
 if code==0 and results.get('uri'):
  uri=urllib.parse.urlparse(results['uri']);assert uri.scheme=='file';shutil.copy2(urllib.parse.unquote(uri.path),out/'calc-window.png');state['status']='CAPTURED — visual verification pending'
 else:state['reason']='System screenshot was cancelled or denied.'
 loop.quit()
def timeout():
 state['reason']='No screenshot selected within 150 seconds.'
 if handle[0]:
  try:bus.call_sync('org.freedesktop.portal.Desktop',handle[0],'org.freedesktop.portal.Request','Close',None,None,Gio.DBusCallFlags.NONE,3000,None)
  except Exception:pass
 loop.quit();return False
try:
 bus.signal_subscribe('org.freedesktop.portal.Desktop','org.freedesktop.portal.Request','Response',None,None,Gio.DBusSignalFlags.NONE,response,None)
 opts={'handle_token':GLib.Variant('s','csci_'+str(os.getpid())),'interactive':GLib.Variant('b',True)}
 value=bus.call_sync('org.freedesktop.portal.Desktop','/org/freedesktop/portal/desktop','org.freedesktop.portal.Screenshot','Screenshot',GLib.Variant('(sa{sv})',('',opts)),GLib.VariantType('(o)'),Gio.DBusCallFlags.NONE,10000,None)
 handle[0]=value.unpack()[0];print('Calc is open read-only; choose only the Calc window in the system screenshot dialog.',flush=True)
 GLib.timeout_add_seconds(150,timeout);loop.run()
except Exception as e:state['reason']=str(e)
finally:
 (out/'capture.json').write_text(json.dumps(state,ensure_ascii=False,indent=2)+'\n');print(json.dumps(state,ensure_ascii=False,indent=2),flush=True)
 try:doc.close(True)
 except Exception:pass
 try:desktop.terminate()
 except Exception:pass
 try:proc.wait(timeout=5)
 except subprocess.TimeoutExpired:proc.terminate()
