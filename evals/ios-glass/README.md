# dsstack iOS 27 · Liquid Glass

이 사례는 Apple HIG에서 기능 계층을, Apple iOS and iPadOS 27 Kit에서 컨트롤과 재질을, Wanted에서 가이드의 설명 방식을 채택했다. 프로젝트 전용 5개 페이지를 파일 앞에 두고 기존 참고 자료와 iOS 설정 패턴을 보존했다. [시작 보드](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-1095)

| 역할 | 프로젝트 자산 | Apple 원본 | 정의 |
| --- | --- | --- | --- |
| 루트 탐색 | Primary tabs | Tab Bar - iPhone | 목적지 3개 × 기본·불투명 = 6개 변형 |
| 보관함 검색 | Library search | Toolbar - Bottom - iPhone | 대기·편집 × 기본·불투명 = 4개 변형 |

가이드에는 용도, 해부 구조, 속성, 크기와 배치, 프로젝트가 바꾼 항목, 접근성, 원본 링크와 연결된 표본이 있다. 검색 기본 문구는 프로젝트 변수, 검색 전경과 선택 탭 색상은 프로젝트 색상 역할에 연결했다. 각 로컬 원본은 프로젝트의 표시 모드에 맞는 Apple 인스턴스를 표시한다. [재질](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=90-43) · [원본](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=89-55) · [사용 가이드](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=94-93)

## 검증

- **새 소비 세션.** 격리 설치한 dsstack 0.3.0의 스킬 사본과 [프로젝트 인계 문서](project.md)를 새 읽기 전용 Codex 세션에 제공했다. 세션이 발견·보관함 검색·투명도 줄이기 검색에 사용할 자산, 속성, 배치와 도서 문구를 구조화해 반환했다. Figma 작성 단계에서 그 선택을 실제 로컬 원본과 연결해 세 화면을 만들었다. 이 실행 범위는 같은 파일 안의 소비 화면이다. [결과 화면](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=92-154)
- **재질.** 10개 변형을 라이트·다크에서 각각 삽입했다. 일반 탐색과 대기 검색에는 활성 GLASS 레이어 1개, 일반 편집 검색에는 2개가 있었다. 불투명 변형은 0개였고 표시되는 배경은 프로젝트의 불투명 Surface/Group을 사용했다. 원본 키를 유지하면서 GLASS만 제거한 대조군에서도 효과 개수는 0개였다.
- **실제 레이어.** 속성 패널의 값이 맞아도 다크 입력 문구가 영문 Placeholder로 렌더되는 Apple 변형을 발견했다. 실제 Value 바인딩이 있는 원본 상태를 사용하고 표시 모드별 문자열·전경색까지 검사하도록 수정했다. 세 제품 화면의 스크롤 영역, 하단 바의 앞뒤 순서와 마지막 항목 여백도 확인했다.
- **변경 전파.** 기본 검색 문구의 프로젝트 변수 값을 바꾸자 기존 화면과 가이드 표본 6곳에서 실제 문자열이 함께 바뀌었다. 값을 복구하고 6곳 모두 원복된 것을 확인했다.

로컬 회귀 검사는 저장소 루트에서 `node evals/ios-glass/check-material.mjs`로 실행한다. 실제 파일에서는 [효과 검사기](../../skills/build-system/scripts/inspect-material.js)와 [Figma 검증 코드](verify-figma.js)를 함께 로드한 뒤 `return await verifyIosGlass()`를 실행한다. 승인된 파일에서 임시 표본을 만들고 검사 후 제거한다.

Figma의 실제 연결·렌더를 확인한 결과이며, iOS 런타임에서 설정 전환, VoiceOver, Dynamic Type, 키보드와 동적 광학 렌더링은 별도의 기기 검증 대상이다. [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) · [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
