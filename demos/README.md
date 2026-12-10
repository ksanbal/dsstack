# dsstack 데모 프로젝트

[로컬 HTML·SVG 데모 검증 결과](RESULTS.md) · [Figma에서 iOS 27·Material 3·shadcn 키컬러 검증](figma-brand/README.md)

각 `project/`는 작업을 시작하기 전의 프로젝트입니다. 요청문과 검사기는 바깥에 두어 에이전트가 검증 정답을 읽지 않고 작업하도록 했습니다. HTML과 SVG는 별도 서버 없이 브라우저로 열 수 있습니다.

| 데모 | 실무 요청 | 확인할 결과 |
| --- | --- | --- |
| [도서 목록](reading-room/project/index.html) | [두 카드의 상태 배지를 공통 디자인 시스템으로 추출](reading-room/prompt.md) | 문구와 외관이 유지되고 두 카드 모두 공통 색상 토큰 변경을 따라야 합니다. 보류 중인 상태는 구현 범위 밖입니다. |
| [중앙역 출발 안내](departures/project/index.html) | [밝은 테마와 어두운 테마의 공개 토큰 마이그레이션](departures/prompt.md) | 내부 사용처는 새 이름을 사용하고 외부 사용처는 이전 이름으로도 새 값을 받아야 합니다. 지연 안내의 색은 독립적으로 유지됩니다. |
| [상담 예약](appointments/project/index.html) | [키보드로 예약 시간을 선택하고 요약을 갱신](appointments/prompt.md) | 320px와 데스크톱에서 단일 선택, 포커스 표시, 키보드·포인터 입력 및 예약 정보 보존을 확인합니다. |
| [정원 안내지도](wayfinding/project/map.svg) | [SVG 표식과 무장애 동선 근거 감사](wayfinding/prompt.md) | 렌더링이 같은 표식의 실제 심볼 참조를 구분하고, 측정 자료가 없는 현장 조건은 미검증으로 남겨야 합니다. 원본은 읽기 전용입니다. |

## 재현

1. [설치 안내](../README.md)에 따라 Codex에 dsstack을 설치합니다.
2. 원하는 데모의 `project/` 내용만 빈 디렉터리에 복사합니다. 그 디렉터리에서 새 Codex 세션을 시작합니다.
3. 도서 목록은 `$dsstack:sanbal-build-system`, 출발 안내는 `$dsstack:sanbal-update`, 상담 예약은 `$dsstack:sanbal-design`, 안내지도는 `$dsstack:sanbal-audit`와 함께 해당 `prompt.md`의 요청을 보냅니다. 같은 조건으로 실행하려면 시작 화면 캡처도 첨부합니다.
4. Python Playwright와 Chromium이 설치된 환경에서 저장소 루트로 돌아와 실제 작업 디렉터리를 검사합니다.

```sh
python3 demos/verify.py appointments /path/to/appointment-project
```

다른 데모는 첫 번째 인자에 `reading-room`, `departures` 또는 `wayfinding`을 넣습니다. 수정 과제의 시작 프로젝트는 의도적으로 검사를 통과하지 않습니다. 지도 검사는 실제 심볼 연결과 렌더링 관찰값을 JSON으로 출력합니다. 이를 에이전트의 감사 답변과 대조해야 합니다.
