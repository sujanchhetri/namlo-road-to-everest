#!/bin/bash
# Installs smoke.apk on the running emulator, opens it twice, and fails if it does not stay open.
app=com.najusdigital.namlo
adb install -r smoke.apk || exit 1
for n in 1 2; do
  adb logcat -c
  adb shell monkey -p $app -c android.intent.category.LAUNCHER 1 > /dev/null
  sleep 25
  adb logcat -d > smoke-log-$n.txt
  adb exec-out screencap -p > smoke-screen-$n.png
  if ! adb shell pidof $app || grep -q "FATAL EXCEPTION\|Fatal signal" <(grep -A60 "FATAL EXCEPTION\|Fatal signal" smoke-log-$n.txt | grep "$app\|AndroidRuntime\|FATAL\|Fatal"); then
    echo "::error::The app crashed or closed"
    grep -A45 "FATAL EXCEPTION\|Fatal signal\|RustStdoutStderr" smoke-log-$n.txt | head -120
    exit 1
  fi
  adb shell am force-stop $app
done
echo "It opens and stays open"
