#!/bin/bash
cd "$(dirname "$0")" || exit 1
echo "Dholera Atlas: http://localhost:8765  (band karne ke liye Ctrl+C)"
(sleep 1; open "http://localhost:8765") &
python3 -m http.server 8765 --bind 127.0.0.1
