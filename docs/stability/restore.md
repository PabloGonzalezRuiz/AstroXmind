# Recuperación sin alterar main

En un clon con historial, localizar el SHA de la PR docs/work-fase-00 y abrirlo en un worktree separado. Para inspeccionar la base funcional ejecutar desde el clon

```sh
git worktree add --detach ../astro-base 77929bdab7f26b9761a01fbe32de143b195b9dab
```

Para recuperar la campaña usar el SHA de la PR en lugar del SHA base y una ruta libre diferente. En la raíz de la copia de la PR comprobar

```sh
git diff --check 77929bdab7f26b9761a01fbe32de143b195b9dab HEAD
git diff --name-status 77929bdab7f26b9761a01fbe32de143b195b9dab HEAD
python3 - <<'PYTHON'
import hashlib, json, pathlib
c = json.loads(pathlib.Path("docs/stability/checkpoint.json").read_text())
for path, digest in c["sha256"].items():
    assert hashlib.sha256(pathlib.Path(path).read_bytes()).hexdigest() == digest, path
print("OK", len(c["sha256"]))
PYTHON
```

Usar checkout con finales LF. El manifiesto excluye su propio fichero. Los SHA A y B permiten recuperar cada bloque con el mismo procedimiento. Si falta C, consultar checkpoint-B.json, después checkpoint-A.json y continuar por siguiente. Ante divergencias comparar el nuevo main y conservar ambas versiones. No hacer reset, force push ni desplegar. La base técnica se reproduce con el pin TT05 de baseline.json, sin sustituirlo por el HEAD auxiliar. La disponibilidad futura de dependencias externas no está garantizada.
