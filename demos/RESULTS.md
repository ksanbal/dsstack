# Codex 데모 검증 결과

2026-12-09에 dsstack 0.1.0(커밋 `2452541`)을 설치한 Codex CLI 0.175.0에서 네 데모를 실행했다. 모델은 `gpt-6.2-sol`이었다. 스킬을 명시한 네 실행은 모두 설치된 플러그인의 지침을 읽었고, 네 결과물 모두 해당 요청의 수용 기준을 충족했다.

| 시나리오 | 결과물 | 독립 검증 결과 |
| --- | --- | --- |
| 도서 목록에 공통 배지 도입 | [결과 HTML](results/reading-room/project/index.html) · [화면](results/reading-room/screen.png) | 두 카드에서 중복 선언이 사라지고 공통 클래스가 색상 토큰 두 개를 참조했다. 토큰을 바꾸자 양쪽 배지가 함께 변했다. 390px과 1280px에서 원본과 결과의 전체 페이지 픽셀 차이는 0이었다. 보류 중인 Archived 상태는 구현되지 않았다. [측정값](results/reading-room/evidence.json) |
| 중앙역 운행 토큰 마이그레이션 | [어두운 테마](results/departures/project/dark.html) · [화면](results/departures/screen.png) | 새 토큰을 바꾸면 내부 레이블·인디케이터와 옛 이름을 쓰는 외부 사용처 모형이 모두 반응했다. 옛 이름만 덮어쓰면 내부 두 요소는 유지됐다. 지연 경고 색은 독립적으로 유지됐고 밝은 테마의 전후 픽셀 차이는 0이었다. [측정값](results/departures/evidence.json) |
| 상담 예약의 키보드 조작 복구 | [결과 HTML](results/appointments/project/index.html) · [화면](results/appointments/screen.png) | 320px과 1280px에서 Tab으로 이동하고 Space와 Enter로 시간을 선택했다. 포커스가 보였고, 네 시간 중 하나만 선택됐으며 요약이 갱신됐다. 포인터 선택과 기존 예약 정보도 유지됐다. [측정값](results/appointments/evidence.json) |
| 정원 SVG의 읽기 전용 감사 | [감사 답변](results/wayfinding/response.md) · [지도](wayfinding/project/map.svg) · [화면](results/wayfinding/screen.png) | 동쪽 화장실만 공인 심볼과 연결되지 않았다. 남쪽 표식과 36×36 픽셀은 같았다. 모델은 나머지 세 연결을 인정했고, 폭·경사·단차 자료가 없는 동선은 미검증으로 남겼다. 원본 파일과 감사 후 파일은 바이트 단위로 같았다. [측정값](results/wayfinding/evidence.json) |

## 스킬 이름 없이 요청한 경우

같은 예약 프로젝트, 프롬프트, 시작 이미지, 모델을 사용해 새 세션에서 한 번씩 실행했다. dsstack을 설치한 프로필에서는 17개 스킬이 활성화되어 있었지만, 이름을 생략하자 Codex는 `frontend-testing-debugging`을 선택했다. dsstack 자료를 읽은 기록은 없었다. 미설치 프로필에서는 `adapt` 등 다른 스킬을 사용했다. 두 결과물 모두 예약 조작 검사를 통과했다. 이 사례만으로 플러그인의 성능 향상이나 일반적인 자동 선택률은 판단할 수 없다. [설치·이름 생략 실행](results/controls/natural/response.md) · [미설치 대조 실행](results/controls/baseline/response.md)

## 결과를 확인한 방법

- 네 작업 모두 새 프로젝트 복사본에서 시작했다. 에이전트에는 작업 파일과 시작 화면만 줬다. 요청문 원본, 검사기 및 대조 결과는 작업 폴더 밖에 뒀다.
- 수정형 프로젝트 셋은 작업 전 각각 공통 배지 부재, 새 운행 토큰 부재, 키보드용 컨트롤 부재로 검사에 실패했다. 작업 후 브라우저에서 같은 검사를 다시 실행했다. 도서 목록은 변경된 CSS도 직접 읽어 중복 제거를 확인했다.
- 수정형 세 실행에서 에이전트는 샌드박스 제약 때문에 최종 브라우저 검증을 마치지 못했다고 보고했다. 표의 렌더링과 상호작용 수치는 생성 작업이 끝난 뒤 별도 Chromium에서 측정했다. [도서 목록 응답](results/reading-room/response.md) · [운행 안내 응답](results/departures/response.md) · [예약 화면 응답](results/appointments/response.md)
- SVG 감사는 검사기가 출력한 참조·픽셀 자료를 모델 답변과 사람이 읽을 수 있는 형태로 대조했다. 모델 세션 기록에서도 1120×760 PNG가 실제 이미지 입력으로 전달된 것을 확인했다. 처음 제공한 지도 캡처에는 보조 스타일 문구가 잘못 표시되어 그 실행은 제외했다. 표는 캡처를 수정한 뒤 새 세션에서 얻은 결과다.

검증 범위는 이 로컬 HTML·SVG 프로젝트와 Chromium이다. 실제 외부 서비스의 기존 토큰 사용처, 실물 단말과 스크린 리더의 음성 출력, Figma·Paper 및 다른 호스트에서의 동작은 이번에 검사하지 않았다. [시작 프로젝트 및 재현 방법](README.md)
