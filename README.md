# Proyecto Final: Sistema Distribuido Delosi (QSR)

## Descripción
Sistema de gestión de pedidos diseñado para alta disponibilidad, enfocado en optimizar el flujo de trabajo en franquicias como KFC, Pizza Hut y Burger King.

## Arquitectura del Sistema
- **Backend:** Nodos de API (Node.js + Express) para procesamiento de transacciones.
- **Balanceador de Carga:** Nginx configurado para distribuir peticiones entre los servicios principales.
- **Resiliencia:** Implementación de comunicación tolerante a fallos para asegurar la continuidad operativa del restaurante en modo offline.
- **Despliegue:** Orquestación mediante Docker Compose.

## Instrucciones de Ejecución
1. Asegúrate de tener **Docker Desktop** instalado.
2. Clona el repositorio:
   `git clone https://github.com/snowoli31/proyecto-distribuidos-delosi.git`
3. Ejecuta el sistema:
   `docker compose up --build`
4. Accede al panel de pedidos en: `http://localhost`
