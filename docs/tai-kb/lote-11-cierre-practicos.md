# Lote 11 — Cierre prácticos
Convocatoria 2025, ordinario 23-05-2026, libre, supuesto II. Borrador.

## kb-powershell-copy
Copy-Item -Path 'C:\DirectorioA\*' -Destination 'C:\DirectorioB' -Recurse copia contenido y subdirectorios al destino existente. -Recurse es el parámetro correcto; -LiteralPath evita expansión de comodines. Copy-Item no elimina origen. Fuente https://learn.microsoft.com/powershell/module/microsoft.powershell.management/copy-item

## kb-linux-rp-filter
net.ipv4.conf.all.rp_filter=1 activa validación estricta de ruta inversa IPv4: descarta si interfaz de entrada no coincide con mejor ruta inversa. 0 desactivado, 2 modo laxo (origen alcanzable por alguna interfaz). Considerar rutas asimétricas y máximo entre all e interfaz. No sustituye filtrado de origen. Fuente https://docs.kernel.org/networking/ip-sysctl.html

## kb-windows-firewall
netsh advfirewall firewall add rule name="Puerto8443" dir=in action=allow protocol=TCP localport=8443. Requiere privilegios; limitar perfiles y orígenes según necesidad real. Alternativa New-NetFirewallRule. Relación contextual firewalld, sin duplicar frecuencia.

## kb-lvm-xfs
PV volumen físico, VG grupo, LV volumen lógico. Con 200 GiB libres ampliar LV de 500 a 600 GiB, después ampliar XFS montado. Ejemplo de laboratorio: lvextend -L 600G /dev/vg_datos/lv_contenido; xfs_growfs /contenido. Verificar capacidad, respaldo y dispositivo antes de ejecutar. XFS permite crecimiento en línea, no reducción convencional. No requiere nuevo PV en supuesto. Fuente https://man7.org/linux/man-pages/man8/xfs_growfs.8.html

## Ampliaciones canónicas
kb-ad-ds: Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools instala rol, no promociona por sí solo; Install-ADDSForest crea bosque, Install-ADDSDomainController añade DC. repadmin /replsummary resume replicación, /showrepl detalla; dcdiag /q errores generales, netdom query fsmo roles, nltest /sc_verify canal seguro. Frecuencia acumulada ordinaria 2, reserva 1.
kb-firewalld-zones: firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" source address="172.19.50.0/27" port port="3306" protocol="tcp" accept'. Activación posterior mediante reload según procedimiento; revisar otras reglas permisivas para garantizar exclusividad. La opción d extraída repite port sin atributo en posición dudosa: cotejar PDF, no copiar literal defectuoso como comando ejecutable. Frecuencia ordinaria 1, reserva 1.

## METADATA-01
| Unidad | A | B | Reserva | Solución |
|---|---|---|---|---|
| kb-ad-ds | Libre-2026-2026Libre1Mod1:supuesto ii:0:19 | Libre-2026-2026Libre1Mod2:supuesto ii:0:19 | false | c |
| kb-powershell-copy | Libre-2026-2026Libre1Mod1:supuesto ii:0:20 | Libre-2026-2026Libre1Mod2:supuesto ii:0:18 | false | c |
| kb-firewalld-zones | Libre-2026-2026Libre1Mod1:supuesto ii:1:1 | Libre-2026-2026Libre1Mod2:supuesto ii:1:1 | true | d |
| kb-linux-rp-filter | Libre-2026-2026Libre1Mod1:supuesto ii:1:2 | Libre-2026-2026Libre1Mod2:supuesto ii:1:2 | true | b |
| kb-windows-firewall | Libre-2026-2026Libre1Mod1:supuesto ii:1:3 | Libre-2026-2026Libre1Mod2:supuesto ii:1:3 | true | d |
| kb-ad-ds | Libre-2026-2026Libre1Mod1:supuesto ii:1:4 | Libre-2026-2026Libre1Mod2:supuesto ii:1:4 | true | c |
| kb-lvm-xfs | Libre-2026-2026Libre1Mod1:supuesto ii:1:5 | Libre-2026-2026Libre1Mod2:supuesto ii:1:5 | true | c |
Origen directo en cada relación; un año, cero certificadas, código editorial pendiente. Nuevas unidades: Copy-Item ordinaria 1; rp_filter, firewall Windows, LVM reserva 1 cada una. A19/20 y R1–4 provisionales c/c/d/b/d/c; R5 solución técnica c, plantilla pendiente. B sin respuestas; R5 B equivalencia pendiente, otras por texto o hash recuperado. UID A19 q-368c29e53abe7cdb9d3e9330fa706b5bdc2931e533b348b3472e4ea6e837ac8b; A20 q-37f431bf2a3a21ca760add2a8c93b82ad656151fb51f9cbcaff8af5ac0dd300b; R5 A q-e09330a3196e82da0c6fd7b8b420fd1c10cc75c1ef2c70fb031173dc922acaa1. Resto UID pendientes de consolidación. Asociaciones candidatas IV.1/IV.3/IV.7/IV.8. No ejecutar comandos ni modificar producción. Fuentes no abiertas. Siguiente teoría A75–80: TLS, HTTP (reutilizar), pharming, DMZ, bus, VLAN; cotejar B.

## CERT-04C — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. T=primera parte, II=supuesto II; 0=ordinaria, 1=reserva. Todas las parejas tienen content_hash y duplicate_group idénticos. A provisional, B missing en banco.

| Sección/reserva:A/B | UID A | UID B | A provisional |
|---|---|---|---|
| II0:19/19 | q-368c29e53abe7cdb9d3e9330fa706b5bdc2931e533b348b3472e4ea6e837ac8b | q-c7ce344f5080d6e8fb2796d20ff3904babadef42de5f9a920103924da200d4c4 | c |
| II0:20/18 | q-37f431bf2a3a21ca760add2a8c93b82ad656151fb51f9cbcaff8af5ac0dd300b | q-d3ea99ef9c2c380641c38e91c69f33f7df5af7878a6b189af16e671fe4b61a83 | c |
| II1:1/1 | q-56792ae6dc207690e327d94ecbe9255e1ac70c7bce421eff17ae25f56c0428da | q-e5a1f44d44fd430c2cbd660ffa6cc45888cdf9125689e64725de0235cc566022 | d |
| II1:2/2 | q-ddf6acce25a865fd769e3ef58ba95e54bce829803cc57291ad98daf8513febd8 | q-6a2b8e177a275a8fd99bf0eca13850e74b6922579e627f419da75d41b9e1b246 | b |
| II1:3/3 | q-3324bc67dcf76349c970c6256f0d9e052e72fbe6f700b0d2dc7ab50fa040f384 | q-d83c43d300f953ad34f2d9b4f417e2c7a401cbb5a5bd055b346b3f05fa159b02 | d |
| II1:4/4 | q-b1ba0f9c8ed53e29c94f1a7af131d7b97ab8e7ca0bddebd4739eac0fc11de052 | q-5924bbefbcc4e87be0feef627540130b819c68db07bdf0be07be9b80f6c8df26 | c |
| II1:5/5 | q-e09330a3196e82da0c6fd7b8b420fd1c10cc75c1ef2c70fb031173dc922acaa1 | q-e320c8bdcce2bc46bb18d9ae52f48f9e603ec63f81e69b955255ef38868429ba | c |
