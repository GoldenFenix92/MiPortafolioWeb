---
title: "TechnoFix Solutions"
description: "Plataforma de comercio electrónico con estética cyberpunk para servicios técnicos, paquetes promocionales y productos de tiendas externas."
tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "PostgreSQL", "Zustand"]
role: "Desarrollador Full Stack"
tech: "Next.js 16, TypeScript 5, Tailwind CSS v4, Supabase, Zustand, next-intl, Mercado Pago, PayPal, @react-pdf"
links:
  - url: "https://github.com/GoldenFenix92/technofix-solutions"
    label: "GitHub"
    icon: "github"
  - url: "https://technofix-preview.vercel.app"
    label: "Demo"
    icon: "external-link"
---

**El Desafío**
Necesidad de una plataforma de comercio electrónico moderna y completa para ofrecer servicios técnicos, paquetes promocionales y productos afiliados, con una identidad visual cyberpunk diferenciadora y funcionalidades avanzadas como carrito persistente, checkout inteligente con selección de citas, múltiples métodos de pago y un panel de administración robusto.

**Mi Solución**
Diseñé y desarrollé una plataforma full-stack sobre Next.js 16 con App Router, TypeScript estricto y Supabase como backend unificado. Incluye autenticación segura con Google OAuth y verificación de email, carrito persistente con Zustand + localStorage, checkout condicional con calendario interactivo de citas, expansión automática de bundles, notificaciones en tiempo real, panel de administración con 13 rutas (CRUD completo de servicios, paquetes, cupones, órdenes, citas, usuarios, productos externos), generación de tickets PDF, exportación de imágenes promocionales con QR, sincronización automática de precios de Mercado Libre vía web scraping, internacionalización español/inglés con 26 namespaces, y un panel de base de datos con consola SQL, navegador de tablas y exportación DDL/DML.

**Resultado**
Plataforma completa desplegada en producción con 17 tablas PostgreSQL con RLS, 37 endpoints API, 32 componentes UI reutilizables, 26 namespaces de traducción en 2 idiomas, múltiples métodos de pago (transferencia, efectivo, PayPal, Mercado Pago), y un flujo de desarrollo con GitHub Actions para preview y producción en Vercel.
