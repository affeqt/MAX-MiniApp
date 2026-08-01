@echo off
cd /d "c:\Users\User\Documents\MAX-MiniApp"
"C:\PROGRA~1\Git\cmd\git.exe" add .github/workflows/deploy.yml
"C:\PROGRA~1\Git\cmd\git.exe" commit -m "Broaden workflow trigger branches"
"C:\PROGRA~1\Git\cmd\git.exe" push origin master
