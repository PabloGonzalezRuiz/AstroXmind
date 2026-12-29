---
navigation:
  id: Fuentes.Android.Architecture
  parent: Fuentes
  order: 45030
title: "Android — arquitectura de plataforma"
slug: fuentes/tecnologia/android-architecture
---

[Fuente de referencia](https://source.android.com/docs/core/architecture). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-kb-android-kernel">Android: núcleo Linux</h2>

- Android se apoya en el kernel Linux para gestión de memoria, procesos, dispositivos y seguridad
- añade HAL, runtime ART y marco de aplicaciones.
- Android no utiliza como núcleo Windows NT ni Darwin.

[Referencia 1](https://source.android.com/docs/core/architecture) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-android-2023-r2">Contraste de reserva 2023</h2>

✅ 2023 reserva 2 B (seleccionar la que NO es una personalización Android). **Histórico, sin prioridad activa por sí mismo:** PenPoint OS era un sistema operativo autónomo de GO Corporation para ordenadores manejados con lápiz, presentado en enero de 1991, anterior a Android. No es una capa de Android. [Comunicado original de GO de 1991, reproducción documental](https://www.penbasedcomputing.com/timeline/go-announces-penpoint-operating-system-for-mobile-pen-based-computing/). Las otras tres denominaciones sí corresponden a entornos Android de fabricantes; programa II.1 como contexto de sistemas operativos móviles, sin inferir exigibilidad actual de marcas concretas. [Volver a la pregunta 2](doc:TAI.Examen.Y2023.S2#ref-q-37e0598a589204222afc5f507baf90a653d604934c16c71d66a4188c4e20ab61) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-android-miui">MIUI (Xiaomi)</h3>

⚠ 2023 R2 A · histórico de producto. Xiaomi documenta MIUI 14 sobre Android 13 en la Pad 6. HyperOS sucede a MIUI en dispositivos elegibles; no afirmar actualización universal. [Xiaomi Pad 6](https://www.mi.com/global/support/article/KA-40089/) · [Anuncio de transición](https://c.mi.com/global/post/671997). [Volver a la pregunta 2](doc:TAI.Examen.Y2023.S2#ref-q-37e0598a589204222afc5f507baf90a653d604934c16c71d66a4188c4e20ab61) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-android-one-ui">One UI (Samsung)</h3>

⚠ 2023 R2 C · distractor real. Interfaz de usuario de Samsung sobre Android, no un sistema autónomo como PenPoint. [Samsung España](https://www.samsung.com/es/mobile-phone-buying-guide/what-is-one-ui/). [Volver a la pregunta 2](doc:TAI.Examen.Y2023.S2#ref-q-37e0598a589204222afc5f507baf90a653d604934c16c71d66a4188c4e20ab61) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-android-originos">OriginOS (vivo)</h3>

⚠ 2023 R2 D · distractor real. Entorno móvil de vivo lanzado en 2020; las fichas oficiales de producto lo identifican junto a su versión Android. [Historial vivo](https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/en/resource/pdf/481e18edf6e7e2672d6d8271b9b45de1.pdf#page=8) · [Comparador oficial](https://shop.vivo.com/in/compare?spuId=10260). [Volver a la pregunta 2](doc:TAI.Examen.Y2023.S2#ref-q-37e0598a589204222afc5f507baf90a653d604934c16c71d66a4188c4e20ab61) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-push-2023-si16">Mobile push</h2>

✅ 2023 supuesto I P16 B. Mobile push entrega notificaciones a aplicaciones móviles mediante servicios de mensajería. WebView muestra contenido web; CDMA es una técnica de acceso radio; Wi-Fi proporciona conectividad, no el servicio de notificación. [Firebase](https://firebase.google.com/docs/cloud-messaging).
