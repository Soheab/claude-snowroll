# Claude Snowroll

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · **한국어** · [简体中文](../../docs/i18n/README.zh-CN.md)

Chrome과 Edge에서 claude.ai의 눈 효과를 바꿔 보세요. 눈덩이를 굴려 던지거나 눈 높이를 최대 1000%로 설정할 수 있습니다.

**Claude 자체 눈 효과가 필요합니다.** [claude.ai](https://claude.ai/)

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="높이"> | <img src="../../docs/after.png" width="400" alt="높이"> |

## 설치

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · 릴리스 ZIP 파일을 풀고 폴더를 보관하세요.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. 개발자 모드를 켜고 ‘압축해제된 확장 프로그램을 로드합니다’를 눌러 다음 파일이 있는 폴더를 선택하세요. `manifest.json`
4. claude.ai에서 새 채팅을 열거나 탭을 새로고침하세요.

<details>
<summary>설치 (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="설치">

<img src="../../docs/install-2.png" width="560" alt="설치">

<img src="../../docs/install-4.png" width="560" alt="설치">

</details>

## 사용해 보기

**높이** → 300% · **바닥의 눈** → 80 px · **지금 채우기**

바닥의 눈 위에서 마우스를 천천히 움직여 눈덩이를 만드세요. 잡아서 위로 던져 보세요.

<img src="../../docs/ground-ball.png" width="400" alt="바닥의 눈">

| 내 설정 적용 | 모두 무작위로 / 모두 초기화 |
| --- | --- |
| 눈덩이 | 굴릴 때 증가량 0–500% · 시작 크기 30–250% · 최대 크기 15–150 px · 최대 크기에서 부서짐 |
| 쌓인 눈 | 높이 10–1000% · 쌓이는 속도 0–30× · 바닥의 눈 0–1000 px · 눈이 입력창을 가리지 않게 하기 · 눈이 많이 올수록 더 빨리 쌓기 |
| 내리는 눈 | 양 0–500% · 속도 10–500% · 크기 50–300% |

실행 취소와 다시 실행은 입력창 위의 눈에만 적용됩니다 · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## 업데이트 / 문제 해결

파일을 교체하고 확장 프로그램과 claude.ai를 새로고침하세요.

- 눈이 없습니다. 새 채팅에서 눈송이 버튼을 켜세요.
- Claude의 눈 효과가 변경되었습니다. 업데이트를 확인하세요. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## 개인정보 보호

설정은 브라우저에 저장됩니다. 확장 프로그램은 네트워크 요청을 보내지 않습니다. (`storage`, `https://claude.ai/*`)

[상세 안내 (English)](../../docs/guide.md) · [MIT](../../LICENSE)
