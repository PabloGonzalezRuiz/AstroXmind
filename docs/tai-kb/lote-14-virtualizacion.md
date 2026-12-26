# Lote 14 — Virtualización y administración
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false.

## kb-hypervisor-types
Tipo 1 (bare metal) ejecuta la capa de virtualización directamente sobre hardware; tipo 2 sobre SO anfitrión. ESXi y Hyper-V son ejemplos tipo 1; VirtualBox y VMware Workstation tipo 2. Hyper-V usa partición raíz de administración, no equivale a hipervisor alojado. No requiere almacenamiento compartido ni limita a una VM. Contenedores comparten kernel, no son necesariamente VM.

## kb-kubernetes-control-plane
kube-scheduler selecciona nodo para Pods sin asignar considerando recursos solicitados, restricciones, afinidad y taints/tolerations. kube-apiserver expone API; etcd almacena estado; kube-controller-manager ejecuta bucles de reconciliación; kubelet gestiona ejecución en nodo. Scheduler asigna, no ejecuta contenedor. Fuente https://kubernetes.io/docs/concepts/architecture/

## kb-switch-port-security
MAC sticky: dirección segura aprendida dinámicamente e incorporada a running-config; persiste tras reinicio si se guarda configuración. Distinguir MAC segura estática y dinámica, BPDU Guard y PortFast. Port security limita MAC admitidas; no autentica identidad criptográficamente. Referencia contextual VLAN.

## Ampliaciones canónicas
kb-backup-321: snapshot captura estado puntual, puede depender de almacenamiento original y no sustituye backup independiente restaurable. Backup puede ser completo, incremental o diferencial; no necesariamente réplica física exacta. Frecuencia ordinaria 2.
kb-docker-lifecycle: docker run crea e inicia nuevo contenedor y ejecuta comando; descarga imagen si falta según política. docker start reinicia contenedor existente detenido; docker exec ejecuta comando en contenedor activo. Frecuencia ordinaria 4.
kb-ad-ds: PSO define políticas granulares de contraseña y bloqueo (FGPP) para usuarios y grupos globales de seguridad, no directamente OU; precedencia y política resultante determinan aplicación. GPC es componente de GPO almacenado en AD, no PSO. Frecuencia ordinaria 3, reserva 1. Enunciado completo A66 pendiente, opciones y provisional recuperadas.

## METADATA-01
| Unidad | A | B | Solución | Evidencia |
|---|---|---|---|---|
| kb-hypervisor-types | 62 | 65 | b | hash coincidente |
| kb-backup-321 | 63 | 64 | d | B pendiente |
| kb-docker-lifecycle | 64 | 67 | a | hash coincidente |
| kb-kubernetes-control-plane | 65 | 66 | c | texto y opciones coinciden; plantilla A pendiente |
| kb-ad-ds | 66 | 69 | a | B y enunciado completo A pendientes |
| kb-switch-port-security | 67 | 68 | a | B texto parcial coincidente |
IDs: Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N, números tabla; los no recuperados son candidatos. UID A62 q-5c0f4bd7b715df000f11807cd95aaa794bedbd825826f8b5f3046aa95b8d5c2c; B65 q-a52d94bcdb88e469ca26a5b276d311f695379f6d7bc9dec9f9a3330cd1cf12d5; A63 q-8612059f857a29c3bf1322112b661f70cc5a8d5e0b54d6dee73d2fe05b6f1684; A64 q-c1a946c1163722bc47f4cca3c8fbd2910e5d4b883a12e9d88848fb6eed5de5d3; B67 q-6f8dae43614b884b06b6859ff20800976dca2af4ddffb6f2a36f40996ce0f880; A65 q-de2cfbb1369b5c9823993df21635c12383495cc18a7a1226d237e58527ee5442; B66 q-0e82267e6377c98d06137c9fe3da2e752d8d22325580d2a4f802ed9b69bf91e4; A66 q-3ab502489a06f01cdc3f6511f3f44cf75e6d0746d192933445983a42cc3cf7d7; A67 q-c383dd3ded415dd956e743a01f2df689da65de620cc71f36e71980ffbe771c04; B68 q-f1089f6bb52c71dc7188d268c8e91b973d5b0a82301a4e2ab4974312cd8311fe. Otros pendientes. Origen directo, nuevas unidades frecuencia 1 ordinaria, reserva 0; un año; cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas IV.2, IV.3, IV.4 según índice. Fuentes no abiertas. Siguiente A56–61 (pruebas, PR, sistemas de ficheros, tail, cron). Sin producción.

## CERT-04C — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. T=primera parte, II=supuesto II; 0=ordinaria, 1=reserva. Todas las parejas tienen content_hash y duplicate_group idénticos. A provisional, B missing en banco.

| Sección/reserva:A/B | UID A | UID B | A provisional |
|---|---|---|---|
| T0:62/65 | q-5c0f4bd7b715df000f11807cd95aaa794bedbd825826f8b5f3046aa95b8d5c2c | q-a52d94bcdb88e469ca26a5b276d311f695379f6d7bc9dec9f9a3330cd1cf12d5 | b |
| T0:63/64 | q-8612059f857a29c3bf1322112b661f70cc5a8d5e0b54d6dee73d2fe05b6f1684 | q-481794bcbfa017fc87ec7b970dbd23d656ce213f594187466438caf506fe8201 | d |
| T0:64/67 | q-c1a946c1163722bc47f4cca3c8fbd2910e5d4b883a12e9d88848fb6eed5de5d3 | q-6f8dae43614b884b06b6859ff20800976dca2af4ddffb6f2a36f40996ce0f880 | a |
| T0:65/66 | q-de2cfbb1369b5c9823993df21635c12383495cc18a7a1226d237e58527ee5442 | q-0e82267e6377c98d06137c9fe3da2e752d8d22325580d2a4f802ed9b69bf91e4 | c |
| T0:66/69 | q-3ab502489a06f01cdc3f6511f3f44cf75e6d0746d192933445983a42cc3cf7d7 | q-3ee3ae827b8a1ef8fcbfbc535d4492952be2b15856376fc690a6acb626f3c074 | a |
| T0:67/68 | q-c383dd3ded415dd956e743a01f2df689da65de620cc71f36e71980ffbe771c04 | q-f1089f6bb52c71dc7188d268c8e91b973d5b0a82301a4e2ab4974312cd8311fe | a |
