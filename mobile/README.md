# Pinchy 휴대폰 앱

데스크톱 Pinchy가 연결된 릴레이 서버의 히스토리를 폰에서 봅니다. 카드를 탭하면 폰 클립보드로 복사되고(링크는 브라우저로 바로 열립니다), 길게 누르면 **자세히 보기**와 **모든 기기에서 지우기** 메뉴가 나옵니다. 다른 앱에서 공유 시트로 보내거나 앱 안의 **업로드** 버튼으로 사진·파일·클립보드를 올리면 연결된 모든 기기의 히스토리에 나타납니다. 내용은 폰에서 암호화되어 서버는 읽지 못합니다. 데스크톱 1.0 이상과 릴레이 1.0 이상이 필요합니다.

폰에서는 OS가 백그라운드 클립보드 감시를 막기 때문에 데스크톱처럼 자동으로 쌓이지는 않습니다. 앱을 열었을 때 받아오고, 올리는 것은 공유 시트나 **업로드** 버튼으로 합니다. 업로드 시트에서 앨범이나 파일을 열 수 있고, 클립보드 미리보기 카드를 누르면 바로 올라갑니다. 사진 한 장은 이미지로, 여러 장은 사진 묶음으로 올라갑니다. 사진 묶음은 카드에 썸네일 격자로 보이고, 이미지나 썸네일을 탭하면 전체 화면 뷰어가 열려 핀치로 확대하고 좌우로 넘기며 저장·공유·복사할 수 있습니다. 카드 머리띠에는 종류와 보낸 기기 이름이, 아래 줄에는 저장·복사·공유 버튼과 시간·배지가 있습니다. 저장은 사진·이미지를 앨범에, 파일과 텍스트(.txt)는 Android에서 고른 폴더에, iOS에서는 공유 시트의 "파일에 저장"으로 넣습니다. 복사는 클립보드, 공유는 공유 시트입니다. 사진이 아닌 파일은 복사할 수 없어 그 버튼이 흐리게 나옵니다. iOS는 시트를 열 때 "붙여넣기 허용"을 물어보는데, 설정 → Pinchy → 다른 앱에서 붙여넣기를 **허용**으로 두면 다시 묻지 않습니다.

iPhone에서는 **사진·동영상 업로드**로 앨범의 동영상을 고르거나 사진 앱의 공유 시트에서 동영상 한 개를 Pinchy로 보낼 수 있습니다. 동영상은 히스토리에 파일로 올라갑니다.

## 연결

1. 컴퓨터의 Pinchy 설정 → 공유 → **휴대폰 추가**를 누르면 QR이 나옵니다. QR에는 서버 주소, 10분짜리 일회용 코드, 공유 키가 들어 있으니 다른 사람에게 보이지 않게 하세요.
2. 폰 Pinchy를 열어 QR을 찍습니다. 카메라가 안 되면 QR 아래 링크를 복사해 폰으로 보낸 뒤 **복사한 링크로 연결**을 누르세요.
3. 바로 전체 히스토리를 받아옵니다. 설정에서 기기 이름, 연결된 기기, 서버의 보관 정책과 사용량을 볼 수 있습니다.

연결을 끊으려면 설정 맨 아래 **연결 해제**. 이 폰의 키와 받아 둔 히스토리가 지워지고 서버의 기기 목록에서도 빠집니다.

## 설치

릴리즈는 [GitHub Releases](https://github.com/chanyounghur/Pinchy/releases)의 `mobile-vX.Y.Z` 태그에 올라갑니다. 데스크톱 릴리즈(`vX.Y.Z`)와 별개입니다.

### Android

`Pinchy-X.Y.Z.apk`를 폰에서 받아 설치합니다. 처음 한 번 "알 수 없는 앱 설치"를 허용해야 합니다. 모든 릴리즈가 같은 키로 서명되어 새 버전은 이전 버전 위에 그대로 설치됩니다.

### iPhone

IPA는 Apple 인증서로 서명되어 있지 않으며(사이드로더가 앱 그룹 권한을 읽을 수 있게 ad-hoc 서명만 되어 있습니다), 설치하는 사람의 Apple ID로 서명해 넣습니다. 무료 Apple ID로도 되지만 7일마다 다시 서명해야 하고, AltStore·SideStore가 이를 자동으로 해 줍니다.

1. 맥에 [AltServer](https://altstore.io)를 설치하고, 폰을 USB로 연결해 Finder에서 "Wi-Fi에서 이 iPhone 보기"를 켭니다.
2. AltServer 메뉴 → Install AltStore → 폰 선택 → Apple ID 로그인. 폰에서 설정 → 일반 → VPN 및 기기 관리에서 그 Apple ID를 신뢰하고, 설정 → 개인정보 보호 및 보안에서 **개발자 모드**를 켭니다.
3. AltStore의 Sources에 다음 주소를 추가하면 Pinchy가 목록에 나타납니다.

   ```
   https://raw.githubusercontent.com/chanyounghur/Pinchy/main/mobile/altstore.json
   ```

4. 설치. 이후 같은 Wi-Fi에 맥이 켜져 있으면 AltStore가 백그라운드에서 재서명하고, 새 릴리즈는 AltStore에 업데이트로 뜹니다.

집 밖에서도 재서명이 되게 하려면 [SideStore](https://sidestore.io)를 쓰면 됩니다. 소스 주소는 같습니다. 무료 계정은 동시에 앱 3개까지만 서명할 수 있고(AltStore 자체 포함), 사이드로딩에 쓰는 Apple ID가 가끔 보안 잠금을 받는 사례가 있으니 전용 Apple ID를 하나 만들어 쓰는 편이 안전합니다. 다른 앱에서 공유 시트로 보내는 기능은 앱 안의 확장(share extension)이 함께 서명되어야 하므로, AltStore가 확장을 포함해 설치하겠는지 물으면 **포함**을 고르세요. 공유 시트에서 Pinchy를 고르자마자 시트가 닫히기만 한다면 1.0.4 이하의 IPA라서 그렇습니다. AltStore에서 1.1.0 이상으로 업데이트하면 됩니다. 공유 확장은 네이티브 코드라 앱 안의 업데이트로는 고쳐지지 않습니다.

## 업데이트

앱은 열릴 때(그리고 10분에 한 번, 다시 포그라운드로 올 때) 릴레이의 `/updates/manifest`에서 새 JavaScript 번들을 확인합니다. 받아 두면 "새 버전을 받았어요" 토스트가 뜨고 다음에 앱을 열 때 적용되며, 설정 → 앱에서 바로 적용할 수도 있습니다. 그래서 화면과 로직 수정은 릴리즈만 하면 폰에 알아서 들어가고, 네이티브가 바뀌는 릴리즈(새 플러그인, 권한, `runtimeVersion` 변경)만 APK·IPA를 다시 설치하면 됩니다.

흐름은 이렇습니다. 릴리즈 워크플로가 `expo export`로 번들을 뽑아 릴리즈 에셋으로 올리고, 그 주소를 담은 manifest를 서명해 `mobile/updates/<런타임>/<플랫폼>/`에 커밋합니다. 릴레이는 그 manifest를 GitHub에서 받아 5분 캐시로 폰에 전달합니다. 폰은 앱에 들어 있는 인증서로 서명을 확인하고 번들은 GitHub에서 직접 받습니다. 릴레이에는 서명 키가 없어서 번들을 바꿔치기할 수 없습니다.

### 업데이트 서명 키 (한 번만)

```bash
cd mobile
bunx expo-updates codesigning:generate --key-output-directory keys --certificate-output-directory certs \
  --certificate-validity-duration-years 20 --certificate-common-name "Pinchy"
cat keys/private-key.pem | pbcopy      # → GitHub Secret EXPO_UPDATES_PRIVATE_KEY
git add certs/certificate.pem           # 인증서는 커밋, keys/는 .gitignore
```

`certs/certificate.pem`이 커밋된 뒤 만든 APK·IPA는 서명된 업데이트만 받습니다. 그 전에 만든 빌드는 서명을 확인하지 않습니다. 개인키 파일은 따로 백업하고, 바뀌면 인증서도 함께 바꿔 새 바이너리를 배포해야 합니다.

## 개발

[Bun](https://bun.sh)과 Node 22가 필요합니다. 네이티브 모듈을 쓰므로 Expo Go로는 실행할 수 없고 개발 빌드가 필요합니다.

```bash
cd mobile
bun install
bun run typecheck
bun run test                 # 프로토콜 단위 테스트
PINCHY_RELAY_BIN=../relay/target/debug/pinchy-relay bun run test   # 실제 릴레이와 통합 테스트
bunx expo run:ios            # 맥 + Xcode, 연결된 iPhone 또는 시뮬레이터
bunx expo run:android        # Android Studio 또는 연결된 폰
```

- `src/protocol/`: 데스크톱 `src-tauri/src/share.rs`와 같은 암호화와 릴레이 API. `test/vectors.json`은 Rust 쪽에서 `cargo test --lib dump_mobile_vectors -- --ignored`로 만든 알려진 답이고, TS 구현이 그것을 열 수 있어야 합니다.
- `src/sync.ts`: 변경 피드를 따라가는 동기화 엔진. 첫 연결에 전체를 받고 이후 롱폴, 409면 처음부터 다시.
- `src/store/`: SQLite 캐시(`db.ts`)와 보안 저장소의 세션(`session.ts`).
- `src/pick.ts`: 앨범과 파일 선택기에서 올릴 초안 만들기.
- `src/actions.ts`: 카드 탭과 버튼이 하는 일(복사·앨범 저장·공유·링크 열기·지우기).
- `src/updates.ts`: expo-updates 연결. 조인한 릴레이를 업데이트 주소로 쓰고, 포그라운드마다 확인.
- `app/`: expo-router 화면. `index`(히스토리), `join`(QR), `item/[id]`, `settings`, `add`(업로드 시트: 사진·파일·클립보드), `upload`(올리기 확인), `view/[id]`(사진 뷰어).

## 릴리즈

`mobile-vX.Y.Z` 태그를 푸시하면 GitHub Actions가 Android APK, 미서명 iOS IPA, 서명한 OTA 업데이트를 만들어 릴리즈에 올리고, `mobile/altstore.json`과 `mobile/updates/`를 갱신해 `main`에 커밋합니다. 같은 런타임의 기존 설치는 OTA로, 새 설치는 APK·IPA로 그 버전을 받습니다.

1. `mobile/package.json`과 `mobile/app.json`의 버전을 맞춥니다. 빌드 번호는 `app.config.js`가 버전에서 계산합니다(1.2.3 → 10203). 네이티브가 바뀌었으면 `app.json`의 `runtimeVersion`도 올립니다. 그러면 이전 런타임의 설치본은 더 이상 OTA를 받지 않으니 다시 설치해야 합니다.
2. 커밋해서 `main`에 푸시합니다.
3. `git tag mobile-v1.0.0 && git push origin mobile-v1.0.0`

Actions 탭에서 수동 실행하면 릴리즈 없이 APK와 IPA만 아티팩트로 받을 수 있습니다.

### Android 서명 키

릴리즈 APK는 저장소 Secrets의 keystore로 서명합니다. 한 번 만들어 두고 바꾸지 마세요. 키가 바뀌면 기존 설치본 위에 업데이트할 수 없습니다.

```bash
keytool -genkeypair -v -keystore pinchy-release.jks -alias pinchy -keyalg RSA -keysize 2048 -validity 10000
base64 -i pinchy-release.jks | pbcopy
```

| Secret | 값 |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | keystore 파일의 base64 |
| `ANDROID_KEYSTORE_PASSWORD` | keystore 암호 |
| `ANDROID_KEY_ALIAS` | `pinchy` |
| `ANDROID_KEY_PASSWORD` | 키 암호 (keytool에서 따로 정하지 않았다면 keystore 암호와 같음) |

keystore 파일은 저장소에 넣지 말고 따로 백업하세요. iOS 쪽은 서명하지 않으므로 Secret이 필요 없습니다.
