@echo off
cd /d "c:\Users\User\Documents\MAX-MiniApp"
"C:\PROGRA~1\Git\cmd\git.exe" init
"C:\PROGRA~1\Git\cmd\git.exe" config user.name "User"
"C:\PROGRA~1\Git\cmd\git.exe" config user.email "user@example.com"
"C:\PROGRA~1\Git\cmd\git.exe" add .
"C:\PROGRA~1\Git\cmd\git.exe" commit -m "Initial commit"
