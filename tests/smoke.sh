#!/bin/bash
# Installs smoke.apk on the running emulator, opens it twelve times, and fails if it does not stay open.
app=com.najusdigital.namlo
adb() { timeout 120 "$(type -P adb)" "$@"; }       # if the emulator dies, the test must end and not wait for it
adb wait-for-device
for t in 1 2 3; do adb install -r smoke.apk && break; sleep 10; adb wait-for-device; done
again=3; n=1
while [ $n -le 12 ]; do
  adb logcat -c
  adb shell monkey -p $app -c android.intent.category.LAUNCHER 1 > /dev/null
  sleep 10
  adb logcat -d > smoke-log-$n.txt
  adb exec-out screencap -p > smoke-screen-$n.png
  adb shell dumpsys activity activities | grep -m1 -E "topResumedActivity|ResumedActivity"
  if ! adb shell pidof $app || grep -q "FATAL EXCEPTION\|Fatal signal" <(grep -A60 "FATAL EXCEPTION\|Fatal signal" smoke-log-$n.txt | grep "$app\|AndroidRuntime\|FATAL\|Fatal"); then
    why=$(adb shell dumpsys activity exit-info $app | grep -m1 "process=$app ")
    if [ $again -gt 0 ] && [[ $why == *"DEPENDENCY DIED"* ]]; then   # Google Play services restarts itself on a new emulator, and takes down every app that uses it
      again=$((again - 1)); echo "Google Play services restarted and closed the app: opening it again"; sleep 10; continue
    fi
    echo "::error::The app crashed or closed"; echo "$why"
    grep -A45 "FATAL EXCEPTION\|Fatal signal\|RustStdoutStderr" smoke-log-$n.txt | head -120
    exit 1
  fi
  adb shell am force-stop $app; sleep 4         # Android goes on stopping it for a moment, and would take a new start down with it
  n=$((n + 1))
done
echo "It opens and stays open"

# An ad must open when the player asks for one.
tap() {                                          # taps the thing on screen with this text
  for t in 1 2 3 4 5; do
    adb shell uiautomator dump /sdcard/ui.xml > /dev/null 2>&1
    at=$(adb shell cat /sdcard/ui.xml | tr '>' '\n' | grep -E "(text|content-desc)=\"[^\"]*$1" | tail -1 | sed -E 's/.*bounds="\[([0-9]+),([0-9]+)\]\[([0-9]+),([0-9]+)\]".*/\1 \2 \3 \4/')
    if [ -n "$at" ]; then set -- $at; adb shell input tap $((($1 + $3) / 2)) $((($2 + $4) / 2)); sleep 3; return 0; fi
    sleep 3
  done
  echo "WHY"; pgrep qemu-system > /dev/null || { echo "::error::The emulator itself died while looking for $1"; return 1; }; adb shell pidof $app || echo "the app is not running"; adb logcat -d | grep -E "ActivityManager.*namlo|ActivityTaskManager.*namlo|Force stopping|FATAL|Fatal signal|AndroidRuntime|am_crash|has died|Force finishing|Process .*namlo|chromium.*(rror|FATAL)|lowmemory|ANR in|F DEBUG|killing|Killing" | tail -40
  echo "::error::Could not find $1 on the screen"; adb exec-out screencap -p > smoke-screen-lost.png; adb shell cat /sdcard/ui.xml | tr '>' '\n' | grep -oE '(text|content-desc)="[^"]+"' | head -60
  echo "PICTURE"; convert smoke-screen-lost.png -resize 300x600 -quality 60 lost.jpg && base64 -w 0 lost.jpg; echo; return 1
}
adb logcat -c
adb shell monkey -p $app -c android.intent.category.LAUNCHER 1 > /dev/null
sleep 20
size=$(adb shell wm size | tail -1 | grep -oE '[0-9]+x[0-9]+'); w=${size%x*}; h=${size#*x}
# A new player is shown what the buttons do, first on the title and then on the map: Skip closes that
top() { for n in 1 2 3; do adb shell input swipe $((w * 97 / 100)) $((h * 4 / 10)) $((w * 97 / 100)) $((h * 9 / 10)) 250; sleep 1; done; }   # the map opens at the next stop, with its buttons out of sight on an emulator with a mouse. Swiped at the edge: a slow emulator takes a swipe that starts on a stop for a tap, and opens its stages
tap "Skip" && tap "World map" && tap "Skip" && top && tap "Shop Mari" && tap "Watch an ad" || exit 1
for n in 1 2 3 4 5 6; do
  sleep 3
  if adb shell dumpsys activity activities | grep -q "$app/com.google.android.gms.ads.AdActivity"; then sleep 4; adb exec-out screencap -p > smoke-screen-ad.png; echo "A test ad opens"; echo "PICTURE"; convert smoke-screen-ad.png -resize 300x600 -quality 60 ad.jpg && base64 -w 0 ad.jpg; echo; exit 0; fi
done
adb exec-out screencap -p > smoke-screen-ad.png; adb logcat -d > smoke-log-ad.txt
echo "::error::No ad opened"; grep -i "ads\|namlo\|tauri" smoke-log-ad.txt | tail -40
exit 1
