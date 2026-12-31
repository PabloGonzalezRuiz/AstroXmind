import sys, pathlib, json, time, hashlib, base64, re, tempfile, zipfile
from docx import Document
from reportlab.pdfgen import canvas
from PIL import Image, ImageDraw
P=pathlib.Path(__file__).resolve().parent; I=P/'inputs'; O=P/'outputs'; I.mkdir(exist_ok=True); O.mkdir(exist_ok=True)
archive=P.parent/'DOC-IMPORT-AUDIT-01.zip'; expected=json.loads((P.parent/'DOC-IMPORT-STABLE-01.json').read_text())['sha256']; assert hashlib.sha256(archive.read_bytes()).hexdigest()==expected
engine=tempfile.TemporaryDirectory(); zipfile.ZipFile(archive).extractall(engine.name); sys.path.insert(0,engine.name)
from lab import load
from tree_edit import check
cases=[]
def add(name,tokens,heads=(),order=True): cases.append((name,tokens,heads,order))
def txt(name,s,tokens,heads=()): (I/name).write_text(s,encoding='utf8'); add(name,tokens,heads)
txt('01-manual.md','# Manual técnico\n\n## Instalación\n\nConectar el equipo.\n\n## Verificación\n\nComprobar el servicio.\n',['Conectar el equipo.','Comprobar el servicio.'],['Manual técnico','Instalación','Verificación'])
txt('02-programacion.md','# Python\n\n## Ejemplo\n\n```python\n# comentario interno\nprint(42)\n```\n\n## Resultado\n\n42\n',['# comentario interno','print(42)','42'],['Python','Ejemplo','Resultado'])
txt('03-apuntes.txt','BIOLOGÍA\n\nLa célula\nLa membrana regula el intercambio.\n\nEl núcleo\nContiene material genético.\n',['La membrana regula el intercambio.','Contiene material genético.'],['BIOLOGÍA','La célula','El núcleo'])
txt('04-setext.md','Informe\n=======\n\nResultados\n----------\n\nMedición estable.\n',['Medición estable.'],['Informe','Resultados'])
txt('05-tabla.md','# Inventario\n\n| Equipo | Estado |\n| --- | --- |\n| Router | Activo |\n',['Equipo','Estado','Router','Activo'],['Inventario'])
d=Document(); d.add_heading('Manual de redes',0); d.add_heading('Configuración',1); d.add_paragraph('Asignar una dirección IP.'); d.add_heading('Pruebas',2); d.add_paragraph('Verificar conectividad.'); d.save(I/'06-manual.docx'); add('06-manual.docx',['Asignar una dirección IP.','Verificar conectividad.'],['Manual de redes','Configuración','Pruebas'])
d=Document(); d.add_heading('Procedimiento',0); d.add_paragraph('Abrir consola',style='List Number'); d.add_paragraph('Ejecutar diagnóstico',style='List Number'); d.add_paragraph('Cerrar sesión',style='List Number'); d.save(I/'07-listas.docx'); add('07-listas.docx',['Abrir consola','Ejecutar diagnóstico','Cerrar sesión'],['Procedimiento'])
d=Document(); d.add_heading('Informe',0); t=d.add_table(rows=2,cols=2); t.cell(0,0).text='Equipo';t.cell(0,1).text='Estado';t.cell(1,0).text='Servidor';t.cell(1,1).text='Operativo';d.save(I/'08-tabla.docx');add('08-tabla.docx',['Equipo','Estado','Servidor','Operativo'],['Informe'])
d=Document(); d.add_heading('Memoria',0);d.add_paragraph('Texto principal');d.sections[0].header.paragraphs[0].text='Cabecera exclusiva';d.sections[0].footer.paragraphs[0].text='Pie exclusivo';d.save(I/'09-cabecera.docx');add('09-cabecera.docx',['Texto principal','Cabecera exclusiva','Pie exclusivo'],['Memoria'],False)
def pdf(name,lines,tokens,heads=(),order=True):
 c=canvas.Canvas(str(I/name));
 for x,y,t,size in lines: c.setFont('Helvetica',size);c.drawString(x,y,t)
 c.save();add(name,tokens,heads,order)
pdf('10-informe.pdf',[(50,780,'Informe tecnico',20),(50,730,'Resultados',16),(50,700,'La medicion es estable.',12),(50,650,'Conclusiones',16),(50,620,'El equipo funciona.',12)],['La medicion es estable.','El equipo funciona.'],['Informe tecnico','Resultados','Conclusiones'])
pdf('11-columnas.pdf',[(45,740,'Columna izquierda uno',12),(320,740,'Columna derecha uno',12),(45,710,'Columna izquierda dos',12),(320,710,'Columna derecha dos',12)],['Columna izquierda uno','Columna izquierda dos','Columna derecha uno','Columna derecha dos'])
pdf('12-tabla.pdf',[(50,740,'Equipo',12),(250,740,'Estado',12),(50,710,'Servidor',12),(250,710,'Operativo',12)],['Equipo','Estado','Servidor','Operativo'])
im=Image.new('RGB',(800,200),'white');ImageDraw.Draw(im).text((20,30),'Texto exclusivo de imagen',fill='black'); im.save(I/'scan.png');c=canvas.Canvas(str(I/'13-escaneo.pdf'));c.drawImage(str(I/'scan.png'),50,550,width=480,height=120);c.save();add('13-escaneo.pdf',['Texto exclusivo de imagen'])
results=[]
for name,tokens,heads,order in cases:
 data=(I/name).read_bytes(); r={'file':name,'expected_tokens':tokens,'expected_headings':heads,'bytes':len(data)}
 try:
  start=time.perf_counter(); a=load(name,data);r['ms']=round((time.perf_counter()-start)*1000,2);b=load(name,data);check(a);s=a['source']; titles=[n['title'] for n in a['output']['nodes'] if n['id']!='root']; pos=[s.find(t) for t in tokens];r.update(ok=True,deterministic=a==b,original_equal=base64.b64decode(a['original'])==data,fragments_equal=''.join(f['text'] for f in a['fragments'])==s,found=sum(p>=0 for p in pos),order_ok=(pos==sorted(pos) and min(pos)>=0) if order else None,headings_found=sum(h in titles for h in heads),titles=titles,warnings=a['report']['warnings'],nodes=len(a['output']['nodes']));(O/(name+'.md')).write_text(s);(O/(name+'.json')).write_text(json.dumps({k:v for k,v in a.items() if k!='original'},ensure_ascii=False,indent=2))
 except Exception as e:r.update(ok=False,error=repr(e))
 results.append(r);print(name,r.get('ok'),r.get('found'),len(tokens),r.get('headings_found'),len(heads),r.get('order_ok'),r.get('ms'),r.get('error',''))
(P/'results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)); assert hashlib.sha256(archive.read_bytes()).hexdigest()==expected
