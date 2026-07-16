# Practica de seguridad API

API en Node.js y Express para la practica del 7 de julio. Incluye Helmet, HTTPS con certificado autofirmado generado localmente, variables en `.env` y validaciones con `express-validator`.

## Requisitos cubiertos

- Servidor Express usando Helmet.
- Archivo `.env` existente y protegido en `.gitignore`.
- Dos endpoints con validacion usando `express-validator`.
- HTTPS con certificado autofirmado local.
- Endpoint `POST /api/registro` que valida `nombre` y `correo`.

## Instalacion

```bash
npm install
```

Si se clona el proyecto en otra maquina, crear el archivo `.env` a partir de `.env.example`.

## Ejecucion

```bash
npm start
```

El servidor queda disponible en `https://localhost:3443`. El navegador puede mostrar una advertencia porque el certificado es autofirmado.

## Endpoints

### Salud

```http
GET /api/salud
```

### Registro

```http
POST /api/registro
Content-Type: application/json

{
  "nombre": "Daniel",
  "correo": "daniel@example.com"
}
```

### Login de ejemplo

```http
POST /api/login
Content-Type: application/json

{
  "correo": "daniel@example.com",
  "password": "12345678"
}
```

## Pruebas

```bash
npm test
```
