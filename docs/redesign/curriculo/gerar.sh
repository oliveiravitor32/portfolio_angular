#!/bin/sh
# Gera src/assets/files/resume.pdf a partir de curriculo.html (rodar na raiz do projeto)
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$(pwd -W)/src/assets/files/resume.pdf" "file:///$(pwd -W)/docs/redesign/curriculo/curriculo.html"
