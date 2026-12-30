// Offline, standard Node.js only. No API calls or production writes.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const cfg={
  "aliases": {
    "kb-mail-imap-pop3": "kb-mail-imap-pop",
    "kb-mysql-users": "kb-mysql-accounts",
    "kb-apple-lightning": "kb-lightning",
    "kb-k8s-objects": "kb-kubernetes-objects",
    "kb-ssdlc": "kb-secure-sdlc",
    "kb-fiber-pof": "kb-plastic-fiber"
  },
  "aliasReasons": {
    "kb-apple-lightning": "Both labels identify Apple Lightning; same 2023 theory q21.",
    "kb-k8s-objects": "Same Kubernetes object taxonomy, 2023 q23 and q65; retain metadata as narrower.",
    "kb-ssdlc": "Acronym and expanded name Secure SDLC, 2023 q56.",
    "kb-fiber-pof": "Plastic optical fibre / POF, 2023 q72; same material and core characteristics."
  },
  "oldAlias": {
    "kb-go-language": "kb-go",
    "kb-plsql": "kb-oracle-plsql",
    "kb-csrf": "kb-web-csrf",
    "kb-ci-jenkins": "kb-jenkins",
    "kb-windows-local-user": "kb-windows-local-users",
    "kb-iis-reset": "kb-iisreset",
    "kb-pptp": "kb-vpn-pptp",
    "kb-iptables": "kb-linux-iptables",
    "kb-curl": "kb-linux-curl",
    "kb-telnet": "kb-linux-telnet",
    "kb-ping": "kb-network-ping",
    "kb-hostnamectl": "kb-linux-hostnamectl",
    "kb-gzip": "kb-linux-gzip",
    "kb-zip": "kb-linux-zip",
    "kb-systemd-journal": "kb-linux-journalctl",
    "kb-windows-user-accounts": "kb-windows-local-users",
    "kb-windows-certificates": "kb-windows-certmgr",
    "kb-linux-tcp-syncookies": "kb-linux-syn-cookies"
  },
  "hierarchy": {
    "kb-sql-command-types": [
      "kb-sql-dcl"
    ],
    "kb-kubernetes-objects": [
      "kb-k8s-job",
      "kb-k8s-deployment",
      "kb-k8s-metadata"
    ],
    "kb-cpu": [
      "kb-cpu-alu"
    ],
    "kb-raid-levels": [
      "kb-raid4",
      "kb-raid5",
      "kb-raid10"
    ],
    "kb-pdf-standards": [
      "kb-pdf-a",
      "kb-pdf-e",
      "kb-pdf-ua",
      "kb-pdf-x"
    ],
    "kb-object-db-types": [
      "kb-object-db-complex",
      "kb-object-db-extensibility",
      "kb-object-db-schema"
    ],
    "kb-sql-server-ml": [
      "kb-sql-server-revoscaler",
      "kb-sql-server-revoscalepy",
      "kb-sql-server-microsoftml",
      "kb-sql-server-sqlrutils"
    ],
    "kb-apache-java-libraries": [
      "kb-apache-log4j",
      "kb-apache-httpclient",
      "kb-apache-commons-io"
    ],
    "kb-js-frameworks": [
      "kb-angular",
      "kb-react"
    ],
    "kb-secure-sdlc": [
      "kb-sast",
      "kb-dast",
      "kb-sca"
    ],
    "kb-testing-types": [
      "kb-testing-regression",
      "kb-testing-deployment"
    ],
    "kb-metrica-manuals": [
      "kb-metrica-user-manual"
    ],
    "kb-mail-protocols": [
      "kb-mail-smtp",
      "kb-mail-imap-pop"
    ],
    "kb-snmp": [
      "kb-snmp-getbulk"
    ],
    "kb-vpn-protocols": [
      "kb-vpn-pptp",
      "kb-vpn-ipsec",
      "kb-vpn-l2tp"
    ],
    "kb-android-customization": [
      "kb-android-miui",
      "kb-android-one-ui",
      "kb-android-originos"
    ],
    "kb-uml": [
      "kb-uml-multiplicity",
      "kb-uml-class",
      "kb-uml-component",
      "kb-uml-deployment",
      "kb-uml-object",
      "kb-uml-interaction",
      "kb-uml-use-case"
    ],
    "kb-design-patterns": [
      "kb-pattern-chain",
      "kb-pattern-iterator"
    ],
    "kb-ieee-80211": [
      "kb-wifi5",
      "kb-wifi6e",
      "kb-wifi7",
      "kb-wifi-6ghz"
    ],
    "kb-vlan-8021q": [
      "kb-vlan-tagged",
      "kb-vlan-untagged",
      "kb-vlan-trunk"
    ],
    "kb-poe": [
      "kb-poe-plus",
      "kb-poe-plusplus"
    ]
  },
  "rules": [
    [
      "I.2",
      "ce-art(54|6[6-9]|7[0-9]|159|16[0-5])(?:-|$)|ce-tribunal|lo3-1981"
    ],
    [
      "I.3",
      "gobierno-|ley50-1997|ce-art(9[7-9]|10[0-9]|11[0-6])(?:-|$)"
    ],
    [
      "I.1",
      "ce-"
    ],
    [
      "I.4",
      "trebep|ley53-1984|transparencia|ley19-2013|ods|gobierno-abierto"
    ],
    [
      "I.5",
      "lo[134]-20(04|07|23)|ley4-2023|discapacidad|ley39-2006"
    ],
    [
      "I.6",
      "dni|eidas|ley6-2020|ley56-2007|espana-digital|clave-firma|autofirma"
    ],
    [
      "I.7",
      "rgpd|lo3-2018|derechos-digitales"
    ],
    [
      "I.8",
      "ens-|eni-|nti-|ley39-2015|rd209-2003|registro-historico|ley40-art|interoperabilidad|ccn-"
    ],
    [
      "I.9",
      "pid-|rd203-2021|clave-|mfa|auth-otp"
    ],
    [
      "II.1",
      "cpu|cache-l|system-bus|persistent-storage|ram-volatility|power-supply|cisc|risc|memory$|multiplexer|hexadecimal|flynn"
    ],
    [
      "II.2",
      "ssd|hdd|hdmi|raid|usb|ipp|display-resolution|lcd-|lightning|firewire|sata|pata|scsi|dlt"
    ],
    [
      "II.3",
      "tree-|stack$|deque|linked-list|queue|abstract-data|collection-|arrays$|algorithm-|sort-|dijkstra|kruskal|prim$|floyd-warshall|pdf-|csv|json-types|filesystem-interoperability|fs-"
    ],
    [
      "II.4",
      "os-|android-|ios-|kernel-|mobile-sideloading|macos-|unix-init|linux-distributions|penpoint-os|windows-dll"
    ],
    [
      "II.6",
      "python-tensorflow|sql-server-ml|sql-server-revo|sql-server-microsoftml|sql-server-sqlrutils|kimball-"
    ],
    [
      "II.5",
      "nosql|mongodb|couchdb|cassandra|object-db|sql-server-engine|sql-server-dqs|redis|object-identity|oql|ansi-sparc|db-anomalies"
    ],
    [
      "III.1",
      "er-|relational-|db-normalization|db-denormalization"
    ],
    [
      "III.3",
      "sql-|mysql-|oracle-(create-user|all-users|plsql)|tsql"
    ],
    [
      "III.4",
      "oop-|pattern-|design-patterns|uml|object-collections|grasp|booch|fanin-fanout|dfd"
    ],
    [
      "III.5",
      "java-|jdbc|jakarta-|jpa-|jaxb|jaxr|jaxrs|jaxws|dotnet-|csharp-|aspnet-|spring-|maven-|apache-(java|log4j|httpclient|commons-io)|blazor-hybrid|javafx|webview|microprofile|orm|swiftui|xcode|ios-sdk"
    ],
    [
      "III.6",
      "rest-|uri$|ws-|wsdl|wsil|wsi|uddi|soap|raml|openapi|soa|distributed-|http-methods|jwt|xml-encryption|rpc|windows-rpc|apache-cxf|tomcat-"
    ],
    [
      "III.8",
      "wcag|wai-aria|aria-|atag|uaag|accessibility|inclusive-design|rd1112|secure-sdlc|sast|dast|sca|web-xss|web-csrf|cors|csp|hsts|cookie-|security-dimensions|html-alt|html-tabindex"
    ],
    [
      "III.9",
      "git-|github-|version-control|repository-|testing-|code-quality|sonarqube|linter|pmd$|scrum|metrica|jenkins|jmeter|deployment-rollback|software-license|citation|pert"
    ],
    [
      "III.7",
      "html-|js-|css|xml|json-|php-|ajax|sse|websocket|server-side|gecko|webkit|firefox|edge$|xop|angular|react|bootstrap|sass|sgml|xsl|material-design|mobile-push|ruby|go$"
    ],
    [
      "III.2",
      "transpiler|interpreter|compiler|language-generations|boolean-logic|parameter-passing|loop-termination|python-language|fortran|cobol|numpy"
    ],
    [
      "IV.2",
      "backup-|storage-san|san$|nas$|hypervisor|virtualization|thin-provisioning|lvm-|oracle-rman|sql-server-replication|sql-language"
    ],
    [
      "IV.3",
      "docker|kubernetes|k8s-|mail-|postfix|outlook|nginx|rabbitmq|apache-kafka|apache-flink|activemq|apache-virtualhost|iisreset"
    ],
    [
      "IV.4",
      "ad-|windows-local-users|windows-gpresult|checkmk|nagstamon|nagios|influxdb|grafana|tcpdump|snoop|snmp|cmip|network-ping|mdm-"
    ],
    [
      "IV.1",
      "windows-|linux-|unix-gid|unix-uid|unix-root|systemd-|powershell|apt$"
    ],
    [
      "IV.5",
      "signature-|ecdsa|dsa$|sha384|md5|hash-integrity|digital-signature|security-|vulnerability|password-strength|cpd-|key-exchange|network-encryption|ransomware|privilege-escalation|zero-day|keylogger|social-engineering|phishing|smishing|whaling|vishing|quid-pro-quo|pretexting|honeypot|ids$|ips$|siem$|firewall$"
    ],
    [
      "IV.9",
      "vpn|firewalld|waf$|squid|dmz|network-attack|sniffing|spoofing|ddos|pharming|captive-portal|ssh-|wpa|switch-port-security|stp-bpdu-guard|stp-portfast"
    ],
    [
      "IV.7",
      "osi-|tcpip|ipv[46]|ip-public-private|dhcp|arp$|rarp$|nat$|pat$|dns$|icmp|ppp$|ipv6-ppp|network-routing|network-gateway"
    ],
    [
      "IV.8",
      "http-|https-|tls|ssl$|starttls|ftp-|sftp-ftps|ietf|iana|icann|igf|linux-telnet"
    ],
    [
      "IV.10",
      "vlan|ethernet|network-topology|network-star|network-bridge|network-hub|network-switching|network-repeater|stp$|rstp|spb$|switch-dynamic|csma-cd|soho"
    ],
    [
      "IV.6",
      "network-cabling|plastic-fiber|packet-switching|store-forward|bus-termination|poe|ieee|itu$|tia$|lpwan|voip|sip-nat|wifi|ble|cdma|wps"
    ]
  ],
  "uncertainLegacy": [
    "kb-lightning",
    "kb-penpoint-os",
    "kb-vpn-pptp",
    "kb-ssl",
    "kb-cmip",
    "kb-wsil",
    "kb-uddi",
    "kb-wsi",
    "kb-windows-scw",
    "kb-macos-versions",
    "kb-sql-server-revoscaler",
    "kb-sql-server-revoscalepy",
    "kb-sql-server-microsoftml",
    "kb-sql-server-sqlrutils",
    "kb-sql-server-dqs",
    "kb-android-miui",
    "kb-android-originos",
    "kb-rd1112-2018",
    "kb-gobierno-abierto-iv"
  ],
  "overrides": {
    "kb-doubly-linked-list": "II.3",
    "kb-statistical-regression": "II.6",
    "kb-memory-segmentation": "II.4",
    "kb-memory-paging": "II.4",
    "kb-red-black-tree": "II.3",
    "kb-pull-request": "III.9",
    "kb-junit-assert-equals": "III.9",
    "kb-high-availability": "IV.2",
    "kb-circab": "I.9",
    "kb-cross-compiler": "III.2",
    "kb-gobierno-abierto-iv": "I.4",
    "kb-ce-art93": "I.2",
    "kb-ce-art94": "I.2",
    "kb-ce-art86": "I.3",
    "kb-linux-iptables": "IV.9",
    "kb-linux-ip-forward": "IV.7",
    "kb-linux-rp-filter": "IV.9",
    "kb-linux-routing": "IV.7",
    "kb-linux-neighbor": "IV.7",
    "kb-linux-ipv6-ra": "IV.7",
    "kb-linux-tcp-diagnostics": "IV.4",
    "kb-linux-telnet": "IV.8",
    "kb-linux-syn-cookies": "IV.9",
    "kb-linux-curl": "IV.8",
    "kb-windows-firewall": "IV.9",
    "kb-windows-route": "IV.7",
    "kb-windows-netstat": "IV.4",
    "kb-windows-tracert": "IV.4",
    "kb-windows-dns-flush": "IV.7",
    "kb-windows-certmgr": "IV.5",
    "kb-linux-audit": "IV.5",
    "kb-ssh-scp": "IV.9",
    "kb-sql-server-replication": "IV.2",
    "kb-sql-server-engine": "II.5",
    "kb-java-junit-exceptions": "III.9",
    "kb-java-exceptions": "III.5",
    "kb-dotnet-runtime": "III.5",
    "kb-sql-language": "III.3",
    "kb-java-set": "III.5",
    "kb-web-csrf": "III.8",
    "kb-network-encryption": "IV.5",
    "kb-ppp": "IV.7",
    "kb-ios-sdk": "III.5",
    "kb-mobile-push": "III.7",
    "kb-tls-certificate": "IV.8",
    "kb-sip-nat": "IV.6",
    "kb-ad-gpc": "IV.4",
    "kb-trebep-art78": "I.4",
    "kb-ley40-art26": "I.8",
    "kb-go": "III.2",
    "kb-xml-parser": "III.7",
    "kb-xml-encryption": "III.6",
    "kb-apache-virtualhost": "IV.3",
    "kb-http-client": "IV.8"
  },
  "epigraphs": {
    "I.1": "Constitución: derechos, garantías y Corona",
    "I.2": "Cortes, Tribunal Constitucional y Defensor del Pueblo",
    "I.3": "Gobierno y relaciones con las Cortes",
    "I.4": "Empleo público, transparencia y ODS",
    "I.5": "Igualdad, no discriminación, discapacidad y dependencia",
    "I.6": "Sociedad de la información, identidad y firma",
    "I.7": "Protección de datos, derechos digitales y regulación IA",
    "I.8": "Administración electrónica, registros, ENS y ENI",
    "I.9": "Acceso electrónico, identificación, servicios comunes",
    "II.1": "Arquitectura de equipos e informática básica",
    "II.2": "Periféricos y almacenamiento",
    "II.3": "Estructuras, algoritmos y formatos",
    "II.4": "Sistemas operativos",
    "II.5": "Bases de datos y gestores",
    "II.6": "IA, inteligencia de negocio, OLTP y OLAP",
    "III.1": "Modelado y diseño de datos",
    "III.2": "Programación y elementos del lenguaje",
    "III.3": "SQL, procedimientos y disparadores",
    "III.4": "Orientación a objetos, patrones y UML",
    "III.5": "Jakarta EE y .NET",
    "III.6": "Cliente/servidor y servicios web",
    "III.7": "Aplicaciones web",
    "III.8": "Accesibilidad, diseño universal y seguridad de desarrollo",
    "III.9": "Repositorios, metodologías, pruebas e integración continua",
    "IV.1": "Administración de sistemas operativos",
    "IV.2": "Bases de datos, almacenamiento, respaldo y virtualización",
    "IV.3": "Correo, contenedores, microservicios y nube",
    "IV.4": "Administración de LAN, usuarios y monitorización",
    "IV.5": "Seguridad, criptografía, firma y CPD",
    "IV.6": "Comunicaciones y transmisión",
    "IV.7": "TCP/IP y OSI",
    "IV.8": "Internet y protocolos web",
    "IV.9": "Seguridad de redes y VPN",
    "IV.10": "Redes locales y técnicas de acceso"
  }
};
function build(inputs,cfg){
  const [a,c,d,v,old3,old4,old6,full4]=inputs;
  const years=[2023,2024,2026], qs=[a.questions,c.questions2024,c.questions2026], old=[old3,old4,old6];
  const alias=k=>k==null?null:cfg.aliases[k]||k;
  const oldAlias=k=>alias(cfg.oldAlias[k]||k);
  const uniq=x=>[...new Set(x)], sort=x=>uniq(x).sort(), cnt=(xs,key)=>xs.reduce((o,x)=>(o[key(x)]=(o[key(x)]||0)+1,o),{});
  const assert=(test,msg)=>{if(!test)throw Error(msg)};
  const catalog=new Map(), yearQuestions={}, oldChange=[], alternativeDisagreements=[], missingSources=[], allOcc=new Set(), allUID=new Set(),recoveredUIDs=[];
  const sources=[
    {file:"2024-full-close.json",ref:"a71eda27d35397320bec3e8f810175e35457d507",sha:"34569b8b6287605403b9dc2b1101367d892d3086"},
    {file:"2023-full-close.json",ref:"a71eda27d35397320bec3e8f810175e35457d507",sha:"3002aead1cbc11ebd01b2a6c082358fe65248b6d"},
    {file:"cross-2024-2026-01.json",ref:"a71eda27d35397320bec3e8f810175e35457d507",sha:"32e3935f153b89e3059de775424c0ebbc20d1589"},
    {file:"distractors-close.json",ref:"a71eda27d35397320bec3e8f810175e35457d507",sha:"376fa91d485d9e293c87d5d2ba8d9e44eb493ae5"},
    {file:"validity-10-manifest.json",ref:"a71eda27d35397320bec3e8f810175e35457d507",sha:"ac3de235be7040ccda20a7a5c41d31109159476d"},
    {file:"consolidated-2023.json",ref:"b5989c08623e62ce6f07f80ad8102a875dcf9fee",sha:"2671eb3b7e2119623fb9365fa5c7593b7386ba69"},
    {file:"consolidated-2024.json",ref:"b5989c08623e62ce6f07f80ad8102a875dcf9fee",sha:"b4a26674d400aee032bdecf8f95f1efdb184aae2"},
    {file:"consolidated-2026.json",ref:"b5989c08623e62ce6f07f80ad8102a875dcf9fee",sha:"62e135bc98ffa3878670a4291a0ef800155d7ed7"},
  ];
  const crossDiff=[];for(const [year,original,latest] of [[2024,full4.questions,c.questions2024],[2026,d.questions,c.questions2026]]){const index=new Map(original.map(r=>[r.id||r.A,r]));for(const q of latest){let id=q.id||q.A,p=index.get(id);assert(p,"cross missing "+id);assert((q.answer??q.correct??null)===(p.answer??p.correct??null),"cross answer mismatch "+id);if(alias(q.unit||q.primary)!==alias(p.unit||p.primary))crossDiff.push({year,id,field:"primary",previous:p.unit||p.primary,current:q.unit||q.primary});for(const o of q.options){let po=p.options.find(x=>x.letter===o.letter);let before=sort((po.units||[po.unit].filter(Boolean)).map(alias)),after=sort((o.units||[o.unit].filter(Boolean)).map(alias));if(JSON.stringify(before)!==JSON.stringify(after))crossDiff.push({year,id,field:o.letter,previous:before,current:after,related:o.relatedUnits??[]})}}}assert(crossDiff.length===3&&crossDiff.every(r=>r.year===2024),"unexpected cross changes");
  const states=new Map();
  for(const [k,val] of Object.entries(v.units)){
    const norm=oldAlias(k);if(!states.has(norm))states.set(norm,[]);
    states.get(norm).push({key:k,...val});
  }
  const rels=new Map();
  for(const r of v.relations){
    const norm=oldAlias(r.unit);let key=r.id+"|"+norm+"|"+r.origin;
    if(!rels.has(key))rels.set(key,[]);
    rels.get(key).push(r);
  }
  const ensure=(k)=>{let key=alias(k);assert(key,"null unit");if(!catalog.has(key))catalog.set(key,{key,origins:[],aliases:[],canonicalCandidates:[],links:[]});return catalog.get(key)};
  const addOrigin=(u,year,key,source)=>{let x={year,key,source};if(!u.origins.some(v=>v.year===year&&v.key===key&&v.source===source))u.origins.push(x)};
  c.catalog.forEach(r=>{let u=ensure(r.key);
    for(const o of r.origins||[])addOrigin(u,Number(o.year),o.key,"cross-2024-2026-01.json");
    for(const k of r.aliases||[])u.aliases.push(k);
    if(r.canonicalId)u.canonicalCandidates.push(r.canonicalId);
  });
  a.units.forEach(r=>{let u=ensure(r.key);addOrigin(u,2023,r.key,"2023-full-close.json");if(r.canonicalId)u.canonicalCandidates.push(r.canonicalId)});
  for(const [k,target] of Object.entries(cfg.aliases)){assert(catalog.has(target),"alias target missing "+target);catalog.get(target).aliases.push(k)}
  for(const [k,target] of Object.entries(cfg.oldAlias)){if(catalog.has(target)){let u=catalog.get(target);(u.legacyLookupCandidates??=[]).push(k)}}
  for(let n=0;n<3;n++){
    let y=years[n],rows=qs[n],prev=old[n],map=new Map(prev.questions.map(q=>[q.occurrences[0].id,q])),result=[];
    assert(rows.length===135&&map.size===135,`year ${y} count`);
    for(const q of rows){
      const id=q.id||q.A, p=map.get(id);assert(p,`missing prior ${id}`);
      const ann=q.answerStatus.includes("annul"), ans=q.answer??q.correct??null;
      assert(ann||/^[abcd]$/.test(ans),"invalid answer "+id);
      assert((p.correct??null)===ans||ann,"answer discrepancy "+id);
      assert(q.reserve===p.reserve,"reserve mismatch "+id);
      const primary=q.unit||q.primary||null;assert(primary||ann,"missing primary "+id);
      const primaryNorm=alias(primary);assert(!primaryNorm&&ann||catalog.has(primaryNorm),"unlisted primary "+primaryNorm);
      const oldPrimary=p.originalRelation?.unit||p.primary||p.options.find(x=>x.origin==="direct")?.units?.[0]||null;
      if(oldPrimary!==primary)oldChange.push({year:y,id,previous:oldPrimary,current:primary,decision:oldAlias(oldPrimary)===primaryNorm?"alias":"latest-editorial-preserved-review"});
      const occ=p.occurrences.map((o,i)=>{
        if(i===1)assert((q.B||q.occurrences?.[1]?.id)===o.id,"model B mismatch "+id);
        if(y===2026){assert(q.occurrences[i].id===o.id,"occurrence mismatch");if(q.occurrences[i].uid)assert(q.occurrences[i].uid===o.uid,"UID mismatch "+o.id);else recoveredUIDs.push({year:y,id:o.id,uid:o.uid});}
        if(y===2023)assert(q.uid===o.uid,"UID mismatch "+o.id);if(y===2024)recoveredUIDs.push({year:y,id:o.id,uid:o.uid});
        assert(!allOcc.has(o.id)&&!allUID.has(o.uid),"duplicate occurrence "+o.id);
        assert(/^q-[a-f0-9]{64}$/.test(o.uid),"invalid uid "+o.id);
        allOcc.add(o.id);allUID.add(o.uid);
        return {id:o.id,uid:o.uid,model:o.model,historicalCode:o.historicalCode??null,bankGroup:o.duplicate_group??null,bankAnswer:o.answer??null,bankAnswerStatus:o.answerStatus,stem:o.stem??null,rawOptions:o.rawOptions??null};
      });
      const seen=new Set(), opt=q.options.map(o=>{
        assert(/^[abcd]$/.test(o.letter)&&!seen.has(o.letter),"option error "+id);seen.add(o.letter);
        const keys=uniq(o.units||[o.unit].filter(Boolean)),units=sort(keys.map(alias)),previous=p.options.find(x=>x.letter===o.letter);
        assert(previous,"missing previous option");assert(typeof p.occurrences[0].rawOptions?.[o.letter]==="string","missing raw option "+id+" "+o.letter);
        units.forEach(k=>assert(catalog.has(k),"unlisted option "+k+" "+id));
        const relatedKeys=uniq(o.relatedUnits||[]),relatedUnits=sort(relatedKeys.map(alias));relatedUnits.forEach(k=>assert(catalog.has(k),"unlisted related "+k));let historicKeys=previous.units||[],normOld=sort(historicKeys.map(oldAlias)),disagree=y===2026&&JSON.stringify(normOld)!==JSON.stringify(units);
        if(disagree)alternativeDisagreements.push({id,letter:o.letter,previous:historicKeys,current:keys,decision:"retain-both-source-mappings-review"});
        return {letter:o.letter,role:ann?"annulled":o.letter===ans?"direct":"alternative",keys,units,relatedKeys,relatedUnits,linkStatus:o.linkStatus??null,previousKeys:historicKeys,previousMappingConflict:disagree,note:o.note??null,source:o.source??null,sourceStatus:o.sourceStatus??null};
      });assert(seen.size===4,"option missing "+id);
      const correctKeys=ann?[]:opt.find(o=>o.letter===ans).units;
      let direct=ann?[]:sort([primaryNorm,...correctKeys]);
      let alt=ann?[]:sort(opt.filter(o=>o.role==="alternative"&&o.linkStatus!=="context-only-pending-specific-link").flatMap(o=>o.units));
      const related=ann?[]:sort(opt.flatMap(o=>o.relatedUnits));const status=ann?"annulled":q.reserve?"reserve":"ordinary";
      const canonicalCandidates=uniq([q.canonicalId,q.canonical?.id,p.originalRelation?.canonicalId,p.originalRelation?.canonical?.id].filter(Boolean));
      if(primaryNorm){const u=ensure(primaryNorm);u.canonicalCandidates.push(...canonicalCandidates);addOrigin(u,y,primary,y===2023?"2023-full-close.json":"cross-2024-2026-01.json");}
      for(const o of opt)for(const k of [...o.keys,...o.relatedKeys])addOrigin(ensure(k),y,k,y===2023?"2023-full-close.json":"cross-2024-2026-01.json");
      const rr={id,year:y,group:p.group??q.group??null,latestGroup:q.group??null,match:p.match??q.match??null,status,reserveActivation:q.reserve?"unknown":"not-applicable",occurrences:occ,answer:ann?null:ans,answerStatus:q.answerStatus,reportedProvisional:ann?(q.answer??q.correct??null):q.provisionalAnswer??(q.answerStatus.includes("provisional")?ans:null),definitiveAnswer:y===2023?q.definitiveAnswer??null:y===2024&&!ann?ans:null,answerB:q.answerB??null,originalPrimary:primary,primary:primaryNorm,previousPrimary:oldPrimary,primaryNote:q.note??null,source:q.source??null,sourceStatus:q.sourceStatus??null,canonicalCandidates,options:opt,directCandidates:direct,alternativeCandidates:alt,relatedCandidates:related,correctMappingConflict:!ann&&(correctKeys.length===0||correctKeys.some(k=>k!==primaryNorm)),originalRecord:{file:y===2023?"2023-full-close.json":"cross-2024-2026-01.json",id},literalRecord:{file:`consolidated-${y}.json`,id,ref:"b5989c08623e62ce6f07f80ad8102a875dcf9fee"},activeWeight:null};
      if(ann){for(const k of sort([primaryNorm,...opt.flatMap(o=>o.units)].filter(Boolean)))ensure(k).links.push({year:y,question:id,role:"annulled",options:opt.filter(o=>o.units.includes(k)).map(o=>o.letter),status})}
      else{
        for(const [role,list] of [["direct",direct],["alternative",alt],["related",related]]){
          for(let k of list){
            let evidence=rels.get(id+"|"+k+"|"+role)||[];
            ensure(k).links.push({year:y,question:id,role,options:opt.filter(o=>role==="related"?o.relatedUnits.includes(k):o.role===role&&o.units.includes(k)).map(o=>o.letter),status,priorValidity:evidence.some(r=>r.state==="deprecated")?"deprecated":"pending",historicalWeight:status==="ordinary"&&role!=="related"?1:0,activeWeight:evidence.some(r=>r.state==="deprecated")?0:null});
          }
        }
      }
      result.push(rr);
    }
    assert(new Set(result.map(q=>q.id)).size===135,"duplicate question");
    assert(result.filter(q=>q.status==="reserve"||q.status==="annulled"&&q.id.split(":").at(-2)==="1").length===15,"reserve count");
    yearQuestions[y]=result;
  }
  for(const prev of old)for(const u of prev.units){let k=oldAlias(u.unit),r=catalog.get(k);if(r&&u.canonicalId)r.canonicalCandidates.push(u.canonicalId)}
  const hierarchy=[], hs=new Set();
  const pair=(parent,child,source)=>{parent=alias(parent);child=alias(child);assert(catalog.has(parent)&&catalog.has(child),"hierarchy unresolved "+parent+" "+child);assert(parent!==child,"hierarchy self");let t=parent+"|"+child;if(!hs.has(t)){hs.add(t);hierarchy.push({parent,child,type:"broader-topic",status:"editorial-context-only",source})}};
  c.hierarchy.forEach(h=>pair(h.parent,h.child,"cross-2024-2026-01.json"));
  for(const [p,children] of Object.entries(cfg.hierarchy))for(const ch of children)pair(p,ch,"2023 editorial hierarchy");
  const visit=(k,path)=>{assert(!path.includes(k),"hierarchy cycle "+k);for(const h of hierarchy.filter(h=>h.parent===k))visit(h.child,[...path,k])};
  for(const k of catalog.keys())visit(k,[]);
  function scope(key){
    if(cfg.overrides[key])return {epigraph:cfg.overrides[key],method:"editorial-specific"};
    let rule=cfg.rules.find(([e,r])=>new RegExp("^(?:"+r+")").test(key.slice(3)));
    return {epigraph:rule?.[0]||null,method:rule?"editorial-family":"unmapped"};
  }
  for(const u of catalog.values()){
    u.aliases=sort(u.aliases.filter(k=>k!==u.key));u.canonicalCandidates=sort(u.canonicalCandidates);
    u.canonicalId=null;u.catalogOnly=u.links.length===0;
    const evidence=states.get(u.key)||[];
    const exactEvidence=evidence.filter(e=>alias(e.key)===u.key);
    const deprecated=exactEvidence.some(e=>e.state==="deprecated");
    const priorUncertain=exactEvidence.some(e=>e.screen==="uncertain"||e.screen==="deprecated-candidate");
    const sm=scope(u.key), versionSensitive=cfg.uncertainLegacy.includes(u.key);
    u.program2026={...sm,reference:"BOE-A-2026-24839 anexo V apartado 3",state:deprecated?"deprecated":"uncertain",scopeCandidate:!deprecated&&!!sm.epigraph,screen:deprecated?"deprecated":versionSensitive||priorUncertain||!sm.epigraph?"review-priority":"candidate-fit",versionSensitive,priorEvidence:evidence.map(e=>({key:e.key,state:e.state,screen:e.screen})),activeWeight:deprecated?0:null};
    const byYear={};for(let y of years){let l=u.links.filter(x=>x.year===y);let count=(role,status)=>uniq(l.filter(x=>x.role===role&&x.status===status).map(x=>x.question)).length;byYear[y]={directOrdinary:count("direct","ordinary"),directReserve:count("direct","reserve"),alternativeOrdinary:count("alternative","ordinary"),alternativeReserve:count("alternative","reserve"),relatedOrdinary:count("related","ordinary"),relatedReserve:count("related","reserve"),annulled:count("annulled","annulled")}}
    u.frequency={byYear,total:Object.fromEntries(Object.keys(byYear[2023]).map(k=>[k,years.reduce((s,y)=>s+byYear[y][k],0)]))};
    const linkIds=u.links.map(l=>[l.question,l.role].join("|"));assert(new Set(linkIds).size===linkIds.length,"duplicate link "+u.key);
    if(deprecated)u.links.forEach(l=>{l.activeWeight=0});
  }
  const unitList=[...catalog.values()].sort((a,b)=>a.key.localeCompare(b.key));
  let routes=[];
  for(const year of [...years,"all"]){
    const rows=year==="all"?years.flatMap(y=>yearQuestions[y]):yearQuestions[year];
    for(const kind of ["fundamental","expanded"]){
      const ordinary=sort(rows.filter(q=>q.status==="ordinary").flatMap(q=>kind==="fundamental"?q.directCandidates:[...q.directCandidates,...q.alternativeCandidates,...q.relatedCandidates]));
      const reserve=sort(rows.filter(q=>q.status==="reserve").flatMap(q=>kind==="fundamental"?q.directCandidates:[...q.directCandidates,...q.alternativeCandidates,...q.relatedCandidates]));
      const historicalAnnulled=sort(rows.filter(q=>q.status==="annulled").flatMap(q=>(kind==="fundamental"?[q.primary]:[q.primary,...q.options.flatMap(o=>o.units)]).filter(Boolean)));
      const candidates=sort([...ordinary,...reserve]),scopeReview=candidates.filter(k=>catalog.get(k).program2026.screen==="review-priority"),deprecated=candidates.filter(k=>catalog.get(k).program2026.state==="deprecated");
      const curricularCandidates=candidates.filter(k=>catalog.get(k).program2026.screen==="candidate-fit");
      const confirmedActive=[];const allAncestors=new Set();function addAncestors(k){for(const h of hierarchy.filter(h=>h.child===k)){if(!allAncestors.has(h.parent)){allAncestors.add(h.parent);addAncestors(h.parent)}}}candidates.forEach(addAncestors);const ancestors=sort([...allAncestors]).filter(k=>!candidates.includes(k));
      const grouped={};for(const key of candidates){let ep=catalog.get(key).program2026.epigraph??"pending";(grouped[ep]??=[]).push(key)}
      const orderedCandidates=Object.keys(grouped).sort((a,b)=>a.localeCompare(b,"en",{numeric:true})).flatMap(ep=>{const out=[],inSet=new Set(grouped[ep]);function add(k){if(out.includes(k))return;for(const h of hierarchy.filter(h=>h.child===k&&inSet.has(h.parent)))add(h.parent);out.push(k)}grouped[ep].forEach(add);return out});assert(orderedCandidates.length===candidates.length,"ordered coverage");
      const name=(year==="all"?"Preguntas de examen":`Preguntas ${year}`)+(kind==="expanded"?" expandido":"");
      routes.push({name,year,kind,status:"editorial-candidate-not-importable",candidates,ordinary,reserveOnly:reserve.filter(k=>!ordinary.includes(k)),historicalAnnulled,deprecated,scopeReview,curricularCandidates,confirmedActive,orderedCandidates,byEpigraph:grouped,contextOnlyAncestors:ancestors});
      for(const ls of [candidates,ordinary,reserve,historicalAnnulled,scopeReview,deprecated,curricularCandidates,confirmedActive,ancestors])assert(ls.every(k=>catalog.has(k)),"route dangling");
    }
  }
  const get=(y,k)=>routes.find(r=>r.year===y&&r.kind===k); const routeDiff={};for(let y of years)for(let kind of ["fundamental","expanded"]){let before=sort((y===2023?a.routes:c.routes[y])[kind].map(alias)),after=get(y,kind).candidates;routeDiff[y+"-"+kind]={added:after.filter(k=>!before.includes(k)),removed:before.filter(k=>!after.includes(k))};}
  for(const y of [...years,"all"]){const f=get(y,"fundamental"),e=get(y,"expanded");assert(f.candidates.every(k=>e.candidates.includes(k)),"fundamental not subset "+y);assert(!f.curricularCandidates.some(k=>catalog.get(k).program2026.state==="deprecated"),"deprecated eligible");assert(!e.curricularCandidates.some(k=>catalog.get(k).program2026.state==="deprecated"),"deprecated eligible")}
  for(const kind of ["fundamental","expanded"])assert(JSON.stringify(get("all",kind).candidates)===JSON.stringify(sort(years.flatMap(y=>get(y,kind).candidates))),"global union mismatch");
  assert(allOcc.size===675&&allUID.size===675,"occurrence count");
  let summary={groups:years.reduce((s,y)=>s+yearQuestions[y].length,0),occurrences:allOcc.size,options:years.flatMap(y=>yearQuestions[y]).reduce((s,q)=>s+q.options.length,0),catalog:unitList.length,hierarchy:hierarchy.length,aliases:Object.keys(cfg.aliases).length,additionalAliases:Object.keys(cfg.aliasReasons).length,sourceAliasCandidates:Object.keys(cfg.oldAlias).length,programStates:cnt(unitList,u=>u.program2026.state),screens:cnt(unitList,u=>u.program2026.screen),sharedAcrossYears:unitList.filter(u=>years.filter(y=>u.links.some(l=>l.year===y&&l.role!=="annulled")).length>=2).length,allThree:unitList.filter(u=>years.every(y=>u.links.some(l=>l.year===y&&l.role!=="annulled"))).length,routeSizes:routes.map(r=>({name:r.name,candidates:r.candidates.length,ordinary:r.ordinary.length,reserveOnly:r.reserveOnly.length,deprecated:r.deprecated.length,review:r.scopeReview.length,curricular:r.curricularCandidates.length,confirmed:r.confirmedActive.length})),year:Object.fromEntries(years.map(y=>{let q=yearQuestions[y];return [y,{groups:q.length,occurrences:q.flatMap(x=>x.occurrences).length,options:q.flatMap(x=>x.options).length,answers:cnt(q,x=>x.answerStatus),annulled:q.filter(x=>x.status==="annulled").length,ordinary:q.filter(x=>x.status==="ordinary").length,reserve:q.filter(x=>x.status==="reserve").length,correctMappingConflicts:q.filter(x=>x.correctMappingConflict).length,unlinkedOptions:q.flatMap(x=>x.options).filter(o=>!o.units.length).length,unlinkedNeedsReview:q.filter(x=>x.status!=="annulled").flatMap(x=>x.options).filter(o=>!o.units.length&&!o.linkStatus?.includes("no-independent")).length}]})),recoveredUIDs:cnt(recoveredUIDs,x=>x.year),previousPrimaryChanges:oldChange.length,previousOptionMappingDisagreements:alternativeDisagreements.length,orphanUnits:unitList.filter(u=>!u.links.length).map(u=>u.key),canonicalCandidates:unitList.filter(u=>u.canonicalCandidates.length).length,canonicalConflicts:unitList.filter(u=>u.canonicalCandidates.length>1).map(u=>({key:u.key,ids:u.canonicalCandidates}))};
  return {catalog:{status:"editorial-not-importable",sources,program:"BOE-A-2026-24839",aliases:cfg.aliases,aliasReasons:cfg.aliasReasons,legacyLookupOnly:cfg.oldAlias,hierarchy,programEpigraphs:cfg.epigraphs,units:unitList,production:false},questions:yearQuestions,routeManifest:{status:"candidate-not-importable",program:"BOE-A-2026-24839",routes,production:false},audit:{status:"structural-unification-pass-editorial-gates-open",summary,oldChange,alternativeDisagreements,recoveredUIDs,routeDiff,crossDiff,sourceChecks:{expectedGroups:405,expectedOptions:1620,uniqueOccurrences:675,uniqueUIDs:675,originalMaterials:"referenced by immutable commit; no new official PDF audit",oldBankSHA256:old3.bankSha256},limitations:["No independent reread of official templates; 2026 provisional, 2023 partially provisional.","Latest full-close editorial mapping takes precedence; older literal/UID evidence preserved by immutable pointer.","Raw alternatives and available stems recovered from prior consolidation, not independently re-extracted from PDF.","Scope mapping is candidate-only and not a certification of exact question proposition, current technical versions, legal amendments or source equivalence.","No canonical production hexadecimal IDs assigned; no content import.","Unlinked alternatives and conflicts require review; no active frequency assigned to pending or uncertain units."]}};
}
const names=["2023-full-close.json","cross-2024-2026-01.json","distractors-close.json","validity-10-manifest.json","consolidated-2023.json","consolidated-2024.json","consolidated-2026.json","2024-full-close.json"];
const expected={"2024-full-close.json":"34569b8b6287605403b9dc2b1101367d892d3086","2023-full-close.json":"3002aead1cbc11ebd01b2a6c082358fe65248b6d","cross-2024-2026-01.json":"32e3935f153b89e3059de775424c0ebbc20d1589","distractors-close.json":"376fa91d485d9e293c87d5d2ba8d9e44eb493ae5","validity-10-manifest.json":"ac3de235be7040ccda20a7a5c41d31109159476d","consolidated-2023.json":"2671eb3b7e2119623fb9365fa5c7593b7386ba69","consolidated-2024.json":"b4a26674d400aee032bdecf8f95f1efdb184aae2","consolidated-2026.json":"62e135bc98ffa3878670a4291a0ef800155d7ed7"};
const sourceDir=process.argv[2], outputDir=process.argv[3];
if(!sourceDir||!outputDir)throw Error('Usage: node rebuild.mjs <pinned-input-files-directory> <new-output-directory>');
if(fs.existsSync(outputDir))throw Error('Output directory must not already exist.');
const inputs=names.map(n=>{const b=fs.readFileSync(path.join(sourceDir,n)); const hash=crypto.createHash('sha1').update(Buffer.from('blob '+b.length+String.fromCharCode(0))).update(b).digest('hex');if(hash!==expected[n])throw Error('Input blob SHA mismatch: '+n+' '+hash);return JSON.parse(b)});
const o=build(inputs,cfg);
// Se restituye únicamente el enunciado público del mismo UID, tras verificar el conjunto.
const pages=new URL('../../../src/content/docs/tai/convocatorias/2026/',import.meta.url);
const stems=new Map();
for(const name of fs.readdirSync(pages).filter(n=>n.endsWith('.md'))){
  const page=fs.readFileSync(new URL(name,pages),'utf8');
  for(const [,uid,body] of page.matchAll(/<h3 id="ref-(q-[a-f0-9]{64})">[^<]*<\/h3>\s*<p>([\s\S]*?)<\/p>/g)){
    if(stems.has(uid))throw Error('UID repetido '+uid);
    stems.set(uid,body.replace(/<br *\/>/g,'\n').replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'));
  }
}
const recovered=o.questions[2026].flatMap(q=>q.occurrences).map(item=>{
  const stem=stems.get(item.uid);
  if(!stem || item.stem!==null)throw Error('Revisar enunciado '+item.uid);
  item.stem=stem;
  return [item.uid,stem];
});
const digest=crypto.createHash('sha256').update(JSON.stringify(recovered)).digest('hex');
if(stems.size!==270 || digest!=='a59cb3bd673d2d10597feb6dc5cf0371c64996c98a7a42171e164bb3a5a437d3')throw Error('Enunciados 2026 distintos del corte verificado');

const {units,...meta}=o.catalog;const shards=[];for(let i=0;i<units.length;i+=200){let name='catalog-'+String(shards.length+1).padStart(2,'0')+'.json';shards.push({name,units:units.slice(i,i+200)})};
const files={'catalog-index.json':{...meta,count:units.length,shards:shards.map(x=>({file:x.name,count:x.units.length,first:x.units[0].key,last:x.units.at(-1).key}))},...Object.fromEntries(shards.map(x=>[x.name,x.units])),'routes.json':o.routeManifest,'audit.json':o.audit,...Object.fromEntries(Object.entries(o.questions).map(([y,q])=>['questions-'+y+'.json',q]))};
fs.mkdirSync(outputDir,{recursive:true});for(const [n,v] of Object.entries(files))fs.writeFileSync(path.join(outputDir,n),JSON.stringify(v)+'\n');
console.log(JSON.stringify(o.audit.summary,null,2));
