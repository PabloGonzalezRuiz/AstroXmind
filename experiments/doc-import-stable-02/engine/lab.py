import sys, json, base64, tempfile, copy
from pathlib import Path
from http.server import BaseHTTPRequestHandler, HTTPServer
from validator import prepare,validate
from rep import catalog,suggest,select,apply,presentation
sys.path.insert(0,str(Path(__file__).parent/'preprocess_engine'))
from preprocess import convert
from tree_edit import check,operate
DEST={'root':'Biblioteca de ensayo','tai':'TAI / Legislación','notes':'Apuntes sintéticos','ce':'TAI / Legislación / Constitución','admin':'TAI / Legislación / Procedimiento administrativo'}
def load(name,data,ocr=False,language="spa"):
    if type(ocr) is not bool or language not in ("spa","eng","spa+eng"): raise ValueError("Configuración OCR inválida")
    with tempfile.TemporaryDirectory() as d:
        p=Path(d)/Path(name).name
        if p.suffix.lower() not in {'.pdf','.docx','.md','.txt'}: raise ValueError('Formato no permitido')
        if len(data)>20_000_000: raise ValueError('Archivo demasiado grande')
        if p.suffix.lower()=='.docx':
            import zipfile,io
            with zipfile.ZipFile(io.BytesIO(data)) as z:
                if sum(i.file_size for i in z.infolist())>100_000_000 or len(z.infolist())>10000: raise ValueError('DOCX expandido demasiado grande')
        p.write_bytes(data);s,report=convert(p,ocr=ocr,language=language)
    if not any(c.isalnum() for c in s): raise ValueError("Documento sin texto utilizable; si es un escaneo, seleccione OCR local explícitamente")
    i=prepare(s); o={'version':'1.0','source_sha256':i['source_sha256'],'nodes':copy.deepcopy(i['preliminary'])};validate(s,i,o)
    return {'ocr_config':{'enabled':ocr,'language':language},'source':s,'fragments':i['fragments'],'output':o,'report':report,'original':base64.b64encode(data).decode(),'name':Path(name).name,'visual':{n['id']:suggest(n) for n in o['nodes']}}
def edit(session,id,field,value):
    x=copy.deepcopy(session);n=next(n for n in x['output']['nodes'] if n['id']==id)
    if field=='representation':
        x['visual'][id]=select(x['visual'][id],value);n.update(apply(n,x['visual'][id]))
    elif field=='kind':
        n['kind']=value;n['review']=value=='unknown';n['reason']='Tipo indeterminado' if n['review'] else ''
    elif field=='confirm':
        if n['kind']=='unknown': raise ValueError('Seleccione un tipo lógico antes de confirmar')
        n['review']=False;n['reason']=''
    else: raise ValueError('Campo no permitido')
    check(x);return x
def export(x,dest):
    if dest not in DEST: raise ValueError('Destino inválido')
    check(x);verify_source(x);return {'navigation_contract':'editorial-1','destination':dest,'destination_label':DEST[dest],**x}
def verify_source(x):
    raw=base64.b64decode(x['original'],validate=True)
    cfg=x.get('ocr_config',{'enabled':False,'language':'spa'})
    fresh=load(x['name'],raw,cfg['enabled'],cfg['language'])
    if fresh['source']!=x['source'] or fresh['report']!=x['report']:
        raise ValueError('Original y Markdown no corresponden')

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path!='/': self.send_error(404);return
        b=Path(__file__).with_name('index.html').read_bytes();self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.end_headers();self.wfile.write(b)
    def do_POST(self):
        try:
            if self.headers.get('Origin') not in (None,'http://127.0.0.1:8765'): raise ValueError('Origen no permitido')
            size=int(self.headers['Content-Length'])
            if not 0<size<40_000_000: raise ValueError('Tamaño HTTP inválido')
            if self.headers.get_content_type()!='application/json': raise ValueError('Content-Type inválido')
            if self.headers.get('Host')!='127.0.0.1:8765': raise ValueError('Host no permitido')
            q=json.loads(self.rfile.read(size));p=self.path
            if p=='/load': r=load(q['name'],base64.b64decode(q['data'],validate=True),q.get('ocr',False),q.get('language','spa'))
            elif p=='/demo': r=load('source.md',Path(__file__).with_name('source.md').read_bytes())
            elif p=='/edit': r=edit(q['session'],q['id'],q['field'],q['value'])
            elif p=='/tree': r=operate(q['session'],q['action'],q['id'],q.get('value'))
            elif p=='/batch-load':
                from batch import item
                r=item(q['name'],base64.b64decode(q['data'],validate=True),q['destination'],q.get('ocr',False),q.get('language','spa'))
            elif p=='/batch-export':
                from batch import plan
                r=plan(q['items'])
            elif p=='/preview':
                from batch import preview
                r=preview(q['session'],q['id'])
            elif p=='/export': r=export(q['session'],q['destination'])
            else: raise ValueError('Ruta inválida')
            status=200
        except Exception as e: status=400;r={'error':str(e) if isinstance(e,ValueError) else 'Solicitud inválida'}
        self.send_response(status);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(json.dumps(r,ensure_ascii=False).encode())
if __name__=='__main__':
    sys.modules['lab']=sys.modules[__name__]
    print('Abrir http://127.0.0.1:8765');HTTPServer(('127.0.0.1',8765),Handler).serve_forever()
