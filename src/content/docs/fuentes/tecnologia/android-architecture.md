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

2023 reserva 2 B (negativa). MIUI (Xiaomi), One UI (Samsung) y OriginOS (vivo) son personalizaciones Android históricamente identificables. PenPoint OS fue un sistema operativo para dispositivos de lápiz, no una capa Android. MIUI ha sido sucedida por HyperOS en dispositivos Xiaomi recientes. Vigencia concreta en programa pendiente.

<h2 id="ref-push-2023-si16">Mobile push</h2>

✅ 2023 supuesto I P16 B. Mobile push entrega notificaciones a aplicaciones móviles mediante servicios de mensajería. WebView muestra contenido web; CDMA es una técnica de acceso radio; Wi-Fi proporciona conectividad, no el servicio de notificación. [Firebase](https://firebase.google.com/docs/cloud-messaging).
