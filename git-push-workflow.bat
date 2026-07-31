@echo off
cd /d "c:\Users\User\Documents\MAX-MiniApp"
"C:\PROGRA~1\Git\cmd\git.exe" status --short --branch
"C:\PROGRA~1\Git\cmd\git.exe" fetch origin
"C:\PROGRA~1\Git\cmd\git.exe" pull --rebase origin master
"C:\PROGRA~1\Git\cmd\git.exe" add .
"C:\PROGRA~1\Git\cmd\git.exe" commit -m "Configure GitHub Pages deployment"
"C:\PROGRA~1\Git\cmd\git.exe" push origin master
