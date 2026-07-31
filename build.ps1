Set-Location 'c:\Users\User\Documents\MAX-MiniApp'
& 'C:\Program Files\nodejs\node.exe' 'c:\Users\User\Documents\MAX-MiniApp\node_modules\vite\bin\vite.js' build *> build-output.txt
exit $LASTEXITCODE
