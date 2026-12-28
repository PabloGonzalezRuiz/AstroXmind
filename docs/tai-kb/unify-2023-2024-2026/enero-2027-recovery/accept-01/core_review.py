# Targeted editorial confirmations only; source-specific study statements,
# no declaration of a certified AstroXmind identity or exhaustive legal transcription.
BOE='https://www.boe.es/buscar/act.php?id='
CE=BOE+'BOE-A-1978-31229'
ENS=BOE+'BOE-A-2022-7191'
CCN='https://www.ccn-cert.cni.es/es/soluciones-seguridad.html'
D={
'kb-ce-art54':(CE+'#a54','Defensor del Pueblo: alto comisionado designado por las Cortes, protege derechos del título I y supervisa la Administración, rindiendo cuentas a las Cortes.'),
'kb-ce-art78':(CE+'#a78','Cada Cámara: mínimo 21 miembros, representación proporcional, presidencia del presidente de la Cámara. Actúa en períodos sin reunión; tras disolución o expiración continúa hasta constitución de las nuevas Cortes, y después rinde cuentas.'),
'kb-ce-art159':(CE+'#a159','12 miembros nombrados por el Rey: 4 Congreso y 4 Senado (3/5 cada Cámara), 2 Gobierno, 2 CGPJ. Mandato de 9 años, renovación por tercios cada 3. Consultar requisitos e incompatibilidades en el artículo.'),
'kb-ce-art66':(CE+'#a66','Congreso y Senado representan al pueblo español; potestad legislativa estatal, aprobación de presupuestos, control del Gobierno, otras competencias constitucionales; inviolabilidad.'),
'kb-ce-art68':(CE+'#a68','Congreso: 300–400 diputados; provincia como circunscripción, Ceuta y Melilla un diputado cada una; sufragio universal, libre, igual, directo y secreto; representación proporcional, mandato de cuatro años salvo disolución.'),
'kb-ce-art71':(CE+'#a71','Inviolabilidad por opiniones en el ejercicio de funciones; inmunidad durante mandato, detención solo por flagrante delito; autorización de la Cámara para inculpar/procesar; Sala Penal del Supremo.'),
'kb-ce-art77':(CE+'#a77','Peticiones individuales/colectivas por escrito, no mediante manifestaciones directas. Las Cámaras pueden remitirlas al Gobierno; este debe explicarse cuando se le exija.'),
'kb-lo3-1981-art3':(BOE+'BOE-A-1981-10325#atercero','Elegible: español mayor de edad con pleno disfrute de derechos civiles y políticos.'),
'kb-ley39-2015-art11':(BOE+'BOE-A-2015-10565#a11','Identificación basta como regla general; firma obligatoria para solicitudes, declaraciones responsables/comunicaciones, recursos, desistimiento de acciones y renuncia de derechos.'),
'kb-ley39-2015-art44':(BOE+'BOE-A-2015-10565#a44','Interesado desconocido, lugar ignorado o intento fallido: anuncio en BOE. Otros medios son complementarios y no sustituyen el BOE.'),
'kb-ens-art13':(ENS+'#a13','Art. 13.2.d: el responsable del sistema concreta la implantación de seguridad y supervisa la operación diaria; puede delegar en administradores/operadores bajo su responsabilidad. No confundir con responsable de seguridad.'),
'kb-ens-compromiso':(ENS,'Anexo IV: compromiso de seguridad es incidente en que, al vulnerarse medidas técnicas u organizativas, información o servicio se exponen real o potencialmente a acceso no autorizado.'),
'kb-ens-criptografia':(ENS,'Anexo II, medida mp.si.2: criptografía de soportes afecta a confidencialidad e integridad (C e I); nivel bajo no aplica, medio aplica, alto añade R1 y R2. Diferenciar firma, registro y bloqueo.'),
'kb-eni-da1':(BOE+'BOE-A-2010-1331','DA 1.ª.1: q) plan de direccionamiento; r) reutilización de activos producto/servicio; u) sistema de referencia documental y repositorios de confianza. «Plan de Seguridad para gestión de ciberataques» no es una NTI de esta enumeración.'),
'kb-nti-intermediacion':(BOE+'BOE-A-2012-10049','III.5: estándares abiertos e interoperables; servicios web como posibilidad (WSDL, XML, seguridad TLS); SCSP 3.0 como regla general, 2 solo en ciertos servicios existentes. III.6 trazabilidad. En examen 2023 la CPS dio D, no memorizar la formulación incompleta de A como prohibición de estándares.'),
'kb-ccn-ada':('https://www.ccn-cert.cni.es/es/soluciones-seguridad/ada.html','ADA: plataforma para análisis avanzado de malware, integra análisis dinámico y estático.'),
'kb-ccn-elena':(CCN,'ELENA: simulación de técnicas de cibervigilancia, no gestión de eventos ni gestor de logs.'),
'kb-ccn-lucia':(CCN,'LUCIA: gestión federada de tickets, incluida gestión coordinada de incidentes.'),
'kb-ccn-emma':('https://www.ccn-cert.cni.es/es/series-ccn-stic/guias/series-ccn-stic/1000-procedimientos-de-empleo-seguro/6059-ccn-stic-1105-procedimiento-de-empleo-seguro-emma/file.html','CCN-STIC 1105: NAC en LAN/WAN, autentica, autoriza y audita accesos mediante políticas; visibilidad/control de activos cableados, wifi y VPN.'),
'kb-sql-server-ml':('https://learn.microsoft.com/en-us/sql/machine-learning/sql-server-machine-learning-services','Machine Learning Services ejecuta Python y R sobre datos relacionales dentro de SQL Server; distinguir de replicación, calidad de datos y motor de base de datos.')}
LOW={
'kb-cmip':'Reconocimiento histórico de gestión de red; no memorizar detalles de tecnología antigua salvo necesidad; prioridad menor.',
'kb-lightning':'Reconocimiento de conector propietario histórico; no asumir que es la interfaz de dispositivos modernos. Prioridad menor.',
'kb-macos-versions':'Histórico: la pregunta «más reciente» se refería a septiembre 2023. No memorizar Ventura como última versión actual. Excluir esa proposición del estudio activo.',
'kb-object-db-matisse':'Ejemplo de producto histórico; priorizar características de objetos y objeto-relacional. Vigencia del producto no comprobada; mantener separado.'}
