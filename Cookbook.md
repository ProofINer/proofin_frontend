# 폴더 이동해서 init
cd /Users/susie/Desktop/Temp_Laptop3/Solidity_Files/Yn
npx @react-native
-community/cli init proofin_frontend --version 0.75.0
cd proofin_frontend
npx react-native-macos-init --version 0.75.33

# 에뮬레이터 한번 켜고 해야함
emulator -list-avds
emulator -avd Pixel_5

# 이거 아래 한 줄로 바로 전체 실행됨!!! 막 터미널 여러 개 켤 필요 없음!!!
npx react-native run-android

# 네비게이션 의존성
npm i react-native-gesture-handler@2.15.0 \
      react-native-screens@^4.13.1 \
      react-native-safe-area-context@^4.10.5

# 아니 또 이제 백엔드 켠 후에는 아래 코드로 하라네
npm start

# IP 확인
ipconfig getifaddr en0

# ================================================= #

# 오류날 때
rm -rf node_modules
rm -rf yarn.lock package-lock.json
rm -rf /tmp/metro-*
watchman watch-del-all || true
rm -rf android/.gradle
rm -rf android/app/build
rm -rf android/build

npm install

npx react-native start --reset-cache

# 오류날 때 2
watchman watch-del-all || true
killall -9 node || true
adb uninstall com.fundit_dapp_frontend || true

rm -rf node_modules android/.gradle android/app/build
npm i

cd android && ./gradlew clean && cd ..

npx react-native start --reset-cache

# 오류날 때 3
cd android
./gradlew clean
cd ..
npx react-native run-android

# 피그마 MCP 연결
cd /Users/susie/Development/cursor-talk-to-figma-mcp-main
bun setup
bun socket
# 새로운 터미널에서
bunx cursor-talk-to-figma-mcp
