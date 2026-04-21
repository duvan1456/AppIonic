# AppIonic - Lista de Tareas

Aplicación móvil de gestión de tareas desarrollada con Ionic y Angular.

## Funcionalidades

- Agregar, editar y eliminar tareas
- Marcar tareas como completadas
- Crear, editar y eliminar categorías
- Asignar categorías a tareas
- Filtrar tareas por categoría
- Almacenamiento local con localStorage

## Tecnologías

- Ionic 7
- Angular 17
- Capacitor
- TypeScript

## Cómo ejecutar el proyecto

### Requisitos previos
- Node.js instalado
- Ionic CLI: `npm install -g @ionic/cli`

### Pasos
```bash
git clone https://github.com/TU_USUARIO/TU_REPO.git
cd AppIonic
npm install
ionic serve
```

## Compilar para Android

```bash
ionic build
npx cap copy android
npx cap open android
```
Desde Android Studio: Build → Generate App Bundles or APKs → Build APK(s)

## Nota sobre iOS

La configuración de iOS está lista con Capacitor. El archivo IPA 
no fue generado por no contar con Mac y Xcode disponibles.

## APK

El archivo `app-debug.apk` se encuentra en:
`android/app/build/outputs/apk/debug/`