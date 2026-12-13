#!/usr/bin/env bash
set -euo pipefail
# Run only on disposable CI simulators. Never pick a connected physical device.
if [[ "$(uname)" == Darwin ]]; then
  : "${SIMULATOR_UDID:?select a simulator}"
  bundle=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$RUNNER_TEMP/Expo.app/Info.plist")
  if [[ $1 == cycle ]]; then
    xcrun simctl launch "$SIMULATOR_UDID" com.apple.Preferences
    sleep 3
    xcrun simctl launch "$SIMULATOR_UDID" "$bundle"
    exit
  fi
  xcrun simctl install "$SIMULATOR_UDID" "$RUNNER_TEMP/Expo.app"
  xcrun simctl list devices | grep "$SIMULATOR_UDID"
  # The same Expo Go deep link registration used by Expo CLI on new simulators.
  prefs="$HOME/Library/Developer/CoreSimulator/Devices/$SIMULATOR_UDID/data/Library/Preferences"
  python3 - "$prefs/com.apple.launchservices.schemeapproval.plist" "$bundle" <<'PY'
import pathlib, plistlib, sys
p = pathlib.Path(sys.argv[1])
data = plistlib.loads(p.read_bytes()) if p.exists() else {}
data['com.apple.CoreSimulator.CoreSimulatorBridge-->exp'] = sys.argv[2]
p.write_bytes(plistlib.dumps(data, fmt=plistlib.FMT_BINARY))
PY
  # Separate a cold launch from opening the project on slow runners.
  xcrun simctl launch "$SIMULATOR_UDID" "$bundle"
else
  export ANDROID_SERIAL=emulator-5554
  [[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" == 1 ]]
  if [[ $1 == cycle ]]; then
    # The launcher intent opens Expo's home screen in a different task.
    # Leave the running experience on the stack, then return to it with Back.
    adb shell am start -W -a android.settings.SETTINGS
    sleep 3
    adb shell input keyevent KEYCODE_BACK
    exit
  fi
  adb shell getprop ro.build.version.release
  adb shell getprop ro.product.model
  adb install -g "$RUNNER_TEMP/expo.apk"
  adb reverse tcp:8081 tcp:8081
  adb reverse tcp:8098 tcp:8098
fi

export EXPO_OFFLINE=1 CI=1 EXPO_NO_TELEMETRY=1
npm start >metro.log 2>&1 &
metro=$!
node receive.mts &
receiver=$!
cleanup() {
  kill "$metro" "$receiver" 2>/dev/null || true
  tail -40 metro.log
  if [[ "$(uname)" == Linux ]]; then
    adb shell dumpsys activity activities | grep -m 2 'mResumedActivity\|topResumedActivity' || true
    adb logcat -d -s AndroidRuntime:E ReactNativeJS:E ReactNative:E Expo:E LOTTIE:E | tail -50
  elif [[ ! -f evidence/pulse-0.png ]]; then
    xcrun simctl io "$SIMULATOR_UDID" screenshot evidence/simulator.png
  fi
}
trap cleanup EXIT
for attempt in {1..60}; do
  if curl -fs http://127.0.0.1:8081/status | grep -q 'packager-status:running'; then break; fi
  sleep 1
done
curl -fsS http://127.0.0.1:8081/status
if [[ "$(uname)" == Darwin ]]; then
  if xcrun simctl openurl "$SIMULATOR_UDID" exp://127.0.0.1:8081; then
    echo "Opened the project in Expo Go"
  else
    result=$?
    [[ $result == 60 ]] || exit "$result"
    sleep 10
    if ! grep -q 'iOS Bundl' metro.log; then
      xcrun simctl openurl "$SIMULATOR_UDID" exp://127.0.0.1:8081
    fi
  fi
else
  adb shell am start -W -a android.intent.action.VIEW -d 'exp://127.0.0.1:8081' -p host.exp.exponent
fi
wait "$receiver"
