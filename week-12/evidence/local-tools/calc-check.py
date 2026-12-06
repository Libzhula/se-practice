from pathlib import Path
import subprocess,sys,time,shutil,hashlib,json,tempfile,datetime
import os
import uno
from com.sun.star.beans import PropertyValue
mode=sys.argv[1];root=Path(sys.argv[2]);ev=root/'evidence';start=datetime.datetime.now(datetime.timezone.utc);tick=time.monotonic()
name='smart-campus-calc.ods' if mode=='week12' else 'carton-quote.ods'
source=root/'lowcode'/name;beforehash=hashlib.sha256(source.read_bytes()).hexdigest()
testdir=ev/'local-calc';testdir.mkdir(exist_ok=True)
copy=testdir/name;shutil.copy2(source,copy)
profile=Path(tempfile.mkdtemp(prefix='csci-calc-profile-',dir='/tmp'));pipe='csci_calc_'+str(int(time.time()*1000))
proc=subprocess.Popen(['libreoffice','-env:UserInstallation='+profile.as_uri(),'--norestore','--nodefault','--nofirststartwizard','--accept=pipe,name='+pipe+';urp;StarOffice.ComponentContext'],stdout=subprocess.DEVNULL,stderr=subprocess.PIPE,text=True,env={**os.environ,'SAL_USE_VCLPLUGIN':'gtk3'})
ctx=uno.getComponentContext();resolver=ctx.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver',ctx)
for i in range(60):
 try: remote=resolver.resolve('uno:pipe,name='+pipe+';urp;StarOffice.ComponentContext');break
 except Exception:
  if proc.poll() is not None: raise RuntimeError(proc.stderr.read())
  time.sleep(.25)
else: raise RuntimeError('UNO connection timeout')
def prop(n,v): p=PropertyValue();p.Name=n;p.Value=v;return p
desktop=remote.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop',remote)
doc=None;rows=[];screenlog='NOT RUN: not attempted'
try:
 doc=desktop.loadComponentFromURL(copy.as_uri(),'_blank',0,(prop('Hidden',False),prop('ReadOnly',False),prop('UpdateDocMode',0),prop('MacroExecutionMode',0)))
 assert doc and doc.supportsService('com.sun.star.sheet.SpreadsheetDocument')
 sheet=doc.Sheets.getByIndex(0);doc.enableAutomaticCalculation(True)
 def cell(addr):return sheet.getCellRangeByName(addr)
 def snap():return [list(r) for r in sheet.getCellRangeByName('A16:C17').getDataArray()]
 fixtures=snap() if mode=='week12' else None
 if mode=='week12':
  cases=[('T1','11:30',60,'No','available'),('T2','10:30',60,'No','overlap'),('T3','11:30',60,'Yes','room_blocked'),('T4','11:30',0,'No','invalid_time'),('T5','11:30',121,'No','too_long'),('T6','08:00',30,'No','past_time'),('T7','13:00',60,'No','available')]
  assert fixtures==[['B1','10:00','11:00'],['B2','14:00','15:00']],fixtures
  for id,st,dur,blocked,expected in cases:
   cell('B5').setString(st);cell('B6').setValue(dur);cell('B7').setString(blocked);cell('B8').setString('09:00');doc.calculateAll()
   actual=cell('B12').getString();msg=cell('B13').getString();assert actual==expected,(id,actual,expected);assert snap()==fixtures
   assert bool(cell('B11').getValue())==(expected=='available');assert msg
   rows.append({'id':id,'input':{'start':st,'durationMinutes':dur,'roomBlocked':blocked,'now':'09:00'},'expected':expected,'actual':actual,'isAvailable':cell('B11').getValue(),'message':msg,'booking_rows':snap(),'verdict':'PASS'})
  rows.append({'id':'T8','expected':'unchanged','actual':'unchanged','booking_rows':snap(),'verdict':'PASS'})
  for val in ['abc',-5,1.5]:
   cell('B5').setString('11:30');cell('B7').setString('No')
   if isinstance(val,str):cell('B6').setString(val)
   else:cell('B6').setValue(val)
   doc.calculateAll();assert cell('B12').getString()=='invalid_time';assert snap()==fixtures
   rows.append({'id':'extra-duration-'+str(val),'actual':cell('B12').getString(),'verdict':'PASS'})
  cell('B5').setString('13:00');cell('B6').setValue(60);cell('B7').setString('No');cell('B8').setString('09:00')
 else:
  cases=json.loads((ev/'common-cases.json').read_text())
  for c in cases:
   cell('B5').setString(c['quantity']);cell('B6').setString(c['service'])
   for repeat in range(c.get('repeat',1)):
    doc.calculateAll();code=cell('B9').getString();amount=cell('B10').getValue();actual=('ok:'+str(int(amount))) if code=='ok' else code
    assert actual==c['expected'],(c['id'],actual,c['expected']);assert cell('B11').getString()
    rows.append({'id':c['id'],'repeat':repeat+1,'quantity':c['quantity'],'service':c['service'],'expected':c['expected'],'actual':actual,'message':cell('B11').getString(),'verdict':'PASS'})
  cell('B5').setString('20');cell('B6').setString('outer')
 doc.calculateAll();controller=doc.getCurrentController();controller.setActiveSheet(sheet)
 controller.setPropertyValue('ZoomValue',90)
 controller.select(cell('B5'));doc.store()
 (testdir/'results.json').write_text(json.dumps({'mode':mode,'started':start.isoformat(),'scope':'repeated local verification; one open document, sequential input changes','source_sha256':beforehash,'rows':rows},indent=2,ensure_ascii=False)+'\n')
 # A real compositor screenshot of the focused Calc window; never render a PDF.
 time.sleep(1)
 shot=subprocess.run(['gdbus','call','--session','--dest','org.gnome.Shell.Screenshot','--object-path','/org/gnome/Shell/Screenshot','--method','org.gnome.Shell.Screenshot.ScreenshotWindow','true','false','false',str(ev/'lowcode-form.png')],capture_output=True,text=True,timeout=15)
 screenlog=f'Exit {shot.returncode}\n{shot.stdout}{shot.stderr}'
 (testdir/'screenshot.log').write_text(screenlog)
 (testdir/'timing.json').write_text(json.dumps({'started':start.isoformat(),'finished':datetime.datetime.now(datetime.timezone.utc).isoformat(),'elapsed_seconds':round(time.monotonic()-tick),'scope':'repeated Calc verification including GUI startup and screenshot, not original development'},indent=2)+'\n')
 assert hashlib.sha256(source.read_bytes()).hexdigest()==beforehash
 print(json.dumps({'mode':mode,'case_rows':len(rows),'source_unchanged':True,'bookings':fixtures,'screenshot':screenlog},ensure_ascii=False,indent=2))
finally:
 if doc:
  try: doc.close(True)
  except Exception: pass
 try: desktop.terminate()
 except Exception: pass
 try:proc.wait(timeout=10)
 except subprocess.TimeoutExpired:proc.terminate()
