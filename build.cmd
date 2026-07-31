@echo off
cd /d c:\Users\User\Documents\MAX-MiniApp
"C:\Program Files\nodejs\node.exe" "c:\Users\User\Documents\MAX-MiniApp\node_modules\vite\bin\vite.js" build > build-output.txt 2>&1
exit /b %ERRORLEVEL%
