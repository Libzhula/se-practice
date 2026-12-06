from pathlib import Path
import subprocess,sys,yaml
repo=Path(__file__).resolve().parents[3]
workflow='.github/workflows/sis-05-checks.yml'
revision=sys.argv[1] if len(sys.argv)>1 else None
if revision:
 r=subprocess.run(['git','show',revision+':'+workflow],cwd=repo,capture_output=True,text=True)
 if r.returncode:
  print('FAIL: root workflow absent at revision '+revision)
  print('Scope: local configuration check, not hosted GitHub Actions execution.')
  raise SystemExit(1)
 source=r.stdout
else:source=(repo/workflow).read_text()
doc=yaml.load(source,Loader=yaml.BaseLoader)
assert set(doc['on'])=={'push','pull_request','workflow_dispatch'}
assert not doc['on']['push'] and not doc['on']['pull_request']
job=doc['jobs']['project-checks']
assert job['defaults']['run']['working-directory']=='sis-05/project'
assert job['steps'][-1]['run']=='make test test-js check-js'
assert doc['permissions']['contents']=='read'
assert set(job['strategy']['matrix']['python'])=={'3.11','3.12','3.13'}
makefile=(repo/'sis-05/project/Makefile').read_text()
for target in ['test','test-js','check-js']:assert '\n'+target+':' in makefile
print('PASS: root workflow triggers on every push and pull request.')
print('PASS: project working directory and all three Make targets exist.')
print('PASS: read-only repository permission and Python matrix configured.')
print('Scope: local configuration check, not hosted GitHub Actions execution.')
