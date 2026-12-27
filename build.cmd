@echo off
setlocal
cd /d "%~dp0"
"%SystemRoot%\Microsoft.NET\Framework\v4.0.30319\csc.exe" /nologo /codepage:65001 /platform:anycpu /target:winexe /optimize+ /debug- /out:CHUer.exe /win32icon:CHUer.ico /resource:index.html,CHUer.index.html /reference:System.Windows.Forms.dll Launcher.cs
exit /b %errorlevel%
