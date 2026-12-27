# Claude Snowroll: claude.ai 눈 효과 확장 프로그램 (Chrome 및 Edge)

[English](../../README.md) · [Nederlands](../../docs/i18n/README.nl.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português (Brasil)](../../docs/i18n/README.pt-BR.md) · [日本語](../../docs/i18n/README.ja.md) · 한국어 · [简体中文](../../docs/i18n/README.zh-CN.md)

[claude.ai](https://claude.ai/)의 새 채팅 페이지에는 눈이 내립니다. 이 확장 프로그램을 쓰면 그 눈을 가지고 놀 수 있습니다. 더 큰 눈덩이를 굴려 던지고, 눈을 원래 높이의 1000%까지 쌓고, 눈이 더 많이 또는 더 적게 내리게 할 수 있습니다. 바닥에도 눈을 깔 수 있습니다. 무료 오픈소스이고 Chrome과 Edge에서 작동합니다.

Claude 자체 눈 효과가 필요합니다.

| 100% | 1000% |
| --- | --- |
| <img src="../../docs/before.png" width="400" alt="claude.ai 새 채팅에 기본 높이로 쌓인 Claude의 눈"> | <img src="../../docs/after.png" width="400" alt="눈 높이를 1000%로 설정한 같은 페이지"> |

## 설치

1. [claude-snowroll-*.zip](https://github.com/Soheab/claude-snowroll/releases/latest) (Assets) · 릴리스 ZIP 파일을 풀고 폴더를 보관하세요.
2. Chrome 111+ `chrome://extensions` / Edge `edge://extensions`
3. 개발자 모드를 켜고 ‘압축해제된 확장 프로그램을 로드합니다’를 눌러 다음 파일이 있는 폴더를 선택하세요. `manifest.json`
4. claude.ai에서 새 채팅을 열거나 탭을 새로고침하세요.

<details>
<summary>설치 스크린샷 (Chrome)</summary>

<img src="../../docs/install-1.png" width="560" alt="개발자 모드를 켠 Chrome 확장 프로그램 페이지">

<img src="../../docs/install-2.png" width="560" alt="‘압축해제된 확장 프로그램을 로드합니다’를 누르고 claude-snowroll 폴더를 선택하는 화면">

<img src="../../docs/install-4.png" width="560" alt="claude-snowroll을 Chrome 툴바에 고정하는 화면">

</details>

## claude.ai에서 눈덩이 굴리고 던지기

‘높이’를 300%, ‘바닥의 눈’을 80 px로 맞추고 ‘지금 채우기’를 누르세요. 바닥의 눈 위에서 마우스를 천천히 움직여 눈덩이를 만드세요. 잡아서 위로 던져 보세요.

<img src="../../docs/ground-ball.png" width="400" alt="claude.ai 입력창 아래 바닥의 눈 위에 놓인 눈덩이">

## 눈 설정

- 눈덩이: 굴릴 때 증가량 0–500%, 시작 크기 30–250%, 최대 크기 15–150 px, 최대 크기에서 부서짐
- 쌓인 눈: 높이 10–1000%, 쌓이는 속도 0–30×, 바닥의 눈 0–1000 px, 눈이 입력창을 가리지 않게 하기, 눈이 많이 올수록 더 빨리 쌓기
- 내리는 눈: 양 0–500%, 속도 10–500%, 크기 50–300%
- 내 설정 적용 / 모두 무작위로 / 모두 초기화

실행 취소와 다시 실행은 입력창 위의 눈에만 적용됩니다 · Ctrl+Z / Ctrl+Shift+Z (Mac: Cmd+Z / Cmd+Shift+Z)

## 업데이트 / 문제 해결

파일을 교체하고 확장 프로그램과 claude.ai를 새로고침하세요.

- 눈이 없습니다. 새 채팅에서 눈송이 버튼을 켜세요.
- Claude의 눈 효과가 변경되었습니다. 업데이트를 확인하세요. [GitHub Issues](https://github.com/Soheab/claude-snowroll/issues)

## 개인정보 보호

설정은 브라우저에 저장됩니다. 확장 프로그램은 네트워크 요청을 보내지 않습니다. (`storage`, `https://claude.ai/*`)

[상세 안내 (English)](../../docs/guide.md) · [MIT](../../LICENSE)
