#!/usr/bin/env bash
cd "$(dirname "$0")"
echo "Agenda de Servicios PWA disponible en http://localhost:8000"
echo "Para detener el servidor, pulsa Ctrl+C."
python3 -m http.server 8000
