# dsstack iOS 27 · Liquid Glass

이 사례는 Apple HIG에서 기능 계층을, Apple iOS and iPadOS 27 Kit에서 컨트롤과 재질을, Wanted에서 가이드의 설명 방식을 채택했다. 프로젝트 전용 5개 페이지를 파일 앞에 두고 기존 참고 자료와 iOS 설정 패턴을 보존했다. [시작 보드](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-1095)

| 역할 | 프로젝트 자산 | Apple 원본 | 정의 |
| --- | --- | --- | --- |
| 루트 탐색 | Primary tabs | Tab Bar - iPhone | 목적지 3개 × 기본·불투명 = 6개 변형 |
| 보관함 검색 | Library search | Toolbar - Bottom - iPhone | 대기·편집 × 기본·불투명 = 4개 변형 |

가이드에는 용도, 해부 구조, 속성, 크기와 배치, 프로젝트가 바꾼 항목, 접근성, 원본 링크와 연결된 표본이 있다. 검색 기본 문구는 프로젝트 변수, 검색 전경과 선택 탭 색상은 프로젝트 색상 역할에 연결했다. 각 로컬 원본은 프로젝트의 표시 모드에 맞는 Apple 인스턴스를 표시한다. [재질](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=90-43) · [원본](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=89-55) · [사용 가이드](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=94-93)

## 0.4.0 읽기 전용 재검증 · 2026-12-14

| 확인한 항목 | 방법과 판정 |
| --- | --- |
| 원본과 게시 상태 | [인계 문서](project.md)의 다섯 원본에서 키와 `getPublishStatusAsync()`를 읽었다. 모두 `UNPUBLISHED`였다. Apple 키트의 원격 연결은 유지되지만 프로젝트 컴포넌트는 같은 파일에서만 재사용을 확인했다. |
| 가이드 연결 | [원본 검사기](../../skills/build-system/scripts/inspect-origin.js)에 원본에서 읽은 패밀리 키를 전달했다. 가이드의 로컬 표본 11개가 해당 패밀리와 일치했다. 탭에 검색 키를 지정한 경우, 로컬 탭에 원격 연결을 요구한 경우, 일반 프레임은 모두 실패로 분류했다. |
| 화면과 재질 | [화면 렌더](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=92-154)와 기존 인스턴스 `92:220`, `92:341`, `92:434`를 대조했다. 발견 라이트, 검색 다크, 투명도 줄이기 다크의 활성 GLASS 레이어는 각각 1·1·0개였다. 세 화면 모두 모드, 원본, 실제 레이블, 색상 바인딩과 스크롤 구조 검사에서 실패·미검증이 없었다. |
| 검색 및 삽입 | 라이브러리 검색 API에서 두 제품명과 일치하는 프로젝트 원본이 반환되지 않았다. 편집기 로컬 Assets 검색·신규 삽입·속성 편집은 이번 읽기 전용 실행에서 미검증이다. |
| 다른 파일의 사용과 업데이트 | 미게시 상태여서 이 파일의 프로젝트 자산으로 원격 삽입, 게시 업데이트 수락, 기존 인스턴스 오버라이드 보존을 확인하지 못했다. [별도 파일 시나리오](../../skills/eval/cases.md#research-to-figma-assets-to-a-fresh-design-session)에서 게시 범위가 승인된 경우에 검사한다. |

## 이전 0.3.0 실행

- **새 소비 세션.** 격리 설치한 dsstack 0.3.0의 스킬 사본과 [프로젝트 인계 문서](project.md)를 새 읽기 전용 Codex 세션에 제공했다. 세션이 발견·보관함 검색·투명도 줄이기 검색에 사용할 자산, 속성, 배치와 도서 문구를 구조화해 반환했다. Figma 작성 단계에서 그 선택을 실제 로컬 원본과 연결해 세 화면을 만들었다. 이 실행 범위는 같은 파일 안의 소비 화면이다. [결과 화면](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=92-154)
- **재질.** 10개 변형을 라이트·다크에서 각각 삽입했다. 일반 탐색과 대기 검색에는 활성 GLASS 레이어 1개, 일반 편집 검색에는 2개가 있었다. 불투명 변형은 0개였고 표시되는 배경은 프로젝트의 불투명 Surface/Group을 사용했다. 원본 키를 유지하면서 GLASS만 제거한 대조군에서도 효과 개수는 0개였다.
- **실제 레이어.** 속성 패널의 값이 맞아도 다크 입력 문구가 영문 Placeholder로 렌더되는 Apple 변형을 발견했다. 실제 Value 바인딩이 있는 원본 상태를 사용하고 표시 모드별 문자열·전경색까지 검사하도록 수정했다. 세 제품 화면의 스크롤 영역, 하단 바의 앞뒤 순서와 마지막 항목 여백도 확인했다.
- **변경 전파.** 기본 검색 문구의 프로젝트 변수 값을 바꾸자 기존 화면과 가이드 표본 6곳에서 실제 문자열이 함께 바뀌었다. 값을 복구하고 6곳 모두 원복된 것을 확인했다.

## 재현

저장소 루트에서 `node evals/ios-glass/check-material.mjs`를 실행한다. 모의 Figma 트리에서 실제 검사 함수를 호출한다. 정상 화면과 변형, 투명하거나 숨은 배경·레이블, 잘못된 연결과 모드, 조회 누락, 변형 순서 변경, 예외 발생 시 임시 표본 정리를 검사한다.

실제 예시 파일에서는 [효과 검사기](../../skills/build-system/scripts/inspect-material.js)와 [Figma 검증 코드](verify-figma.js)를 함께 로드한다. 원본 키와 노드 ID가 이 예시 파일에 맞춰져 있다.

- **기본 동작 변경** — `return await verifyIosGlass()`는 기존 화면 3개만 읽는다. `checks`는 관찰값이다. `scope`를 확인하고 `failures`와 `unverified`를 모두 검토해야 한다.
- **임시 쓰기가 승인된 경우** — `return await verifyIosGlass({ testVariants: true })`로 10개 변형을 두 모드에서 추가 검사한다. 유효한 Standard 표본에서 GLASS를 제거하고 원본 연결과 같은 재질 판정의 실패를 확인한 뒤 임시 노드를 정리한다. 이 모드는 0.4.0에서 로컬 모의 검사로만 재검증했다.

Figma의 실제 연결·렌더를 확인한 결과이며, iOS 런타임에서 설정 전환, VoiceOver, Dynamic Type, 키보드와 동적 광학 렌더링은 별도의 기기 검증 대상이다. [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) · [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
