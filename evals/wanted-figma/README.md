# Wanted Figma 레퍼런스 조사

2026-12-10에 Figma에서 파일의 25개 페이지를 모두 열거하고 페이지별 구조와 전체 렌더를 확인했다. [전체 목록](inventory.jsonl)에는 페이지, 세트별 모든 변형과 노드 ID, 독립 컴포넌트, 변수와 스타일을 담았다. 목록은 참조용이며 dsstack을 실행할 때 읽어야 하는 파일은 아니다. [Wanted 원본](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/)

## 페이지별 조사

| 페이지 | 세트 | 독립 원본 | 세트 안 변형 | 인스턴스 노드 | 확인한 구성 |
| --- | ---: | ---: | ---: | ---: | --- |
| [Overview](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=0-1) | 0 | 0 | 0 | 1946 | 파일 소개와 썸네일 |
| [Updates](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16486-130929) | 0 | 0 | 0 | 0 | 변경 이력 |
| [———— Component ————](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16250-11953) | 1 | 0 | 1 | 26 | 구분 페이지 안에 내부용 세트가 있음 |
| [1 Theme](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16222-137703) | 238 | 4 | 376 | 482 | 아이콘·로고 원본 |
| [2 Element](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16222-137704) | 11 | 1 | 53 | 105 | 비율·여백·장식 원본 |
| [3 Component](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16222-137705) | 97 | 36 | 829 | 11111 | 레이아웃, 액션, 선택·입력, 콘텐츠, 로딩, 탐색, 피드백, 프레젠테이션의 여덟 그룹 |
| [Resource](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=1173-12995) | 3 | 0 | 10 | 8 | 상태·값 배지와 측정 도구 |
| [————    Guideline    ————](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=1174-12996) | 0 | 0 | 0 | 5 | 가이드 제작용 프레임 |
| [⓪ Foundation](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=3242-22217) | 0 | 0 | 0 | 0 | 기초 규칙 목차 |
| [┗ Color - Atomic](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15625-52196) | 0 | 0 | 0 | 0 | 기본 색상 표본 |
| [┗ Color - Semantic](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15625-32983) | 0 | 0 | 0 | 361 | 라이트·다크 역할별 색상 |
| [┗ Typography](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15625-54522) | 0 | 0 | 0 | 247 | 서체와 텍스트 스타일 표본 |
| [┗ Grid](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15625-57936) | 0 | 0 | 0 | 683 | 화면 폭에 따른 그리드 |
| [① Theme](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16257-145131) | 0 | 0 | 0 | 0 | 테마 목차 |
| [┗ Icon](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16257-145132) | 0 | 0 | 0 | 114 | 아이콘 가이드 |
| [┗ Logo](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16257-145133) | 0 | 0 | 0 | 309 | 로고 가이드 |
| [② Element](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16248-4248410) | 0 | 0 | 0 | 0 | 요소 목차 |
| [┗ Basic](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16248-4248411) | 0 | 0 | 0 | 21 | 비율의 원칙·속성·활용 예시 |
| [┗ Spacing](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16248-4248412) | 0 | 0 | 0 | 118 | 여백 가이드 |
| [┗ Decorate](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16248-4248413) | 0 | 0 | 0 | 70 | 장식 요소 가이드 |
| [③ Component](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16250-11954) | 0 | 0 | 0 | 0 | 컴포넌트 안내와 준비 중인 목차 항목 |
| [┗ Guidelines](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16355-159654) | 0 | 0 | 0 | 15 | Montage 가이드 안내 |
| [Ⓜ Makers’ Principle](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=395-1958) | 0 | 0 | 0 | 3 | 제작 원칙 |
| [————    Example    ————](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15851-40631) | 0 | 0 | 0 | 0 | 빈 구분 페이지 |
| [Work](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15851-41248) | 0 | 0 | 0 | 3122 | 채용 제품의 라이트·다크 예시 |
| **전체** | **350** | **41** | **1,269** | **18,746** | Figma 기본 조회 범위의 중첩 인스턴스 포함 |

인스턴스 열은 최초 조사 당시 Figma의 기본 탐색 설정으로 센 값이다. 12월 11일에는 원본 각 페이지를 활성화하고 `figma.skipInvisibleInstanceChildren = false`로 다시 조회했다. 숨은 슬롯의 자식까지 포함한 36개 루트의 인스턴스 합계는 47,284개였다.

세트와 독립 원본 391개에 대해 Figma가 반환한 게시 상태는 `CURRENT` 341개, `CHANGED` 47개, `UNPUBLISHED` 3개다. `CHANGED`는 원본에 게시 이후 변경이 있다는 뜻이다. 파일에서 정의한 자산 수와 소비 팀의 Assets 검색 결과는 서로 다른 지표다.

## 변수와 스타일

| 컬렉션 | 변수 | 모드 |
| --- | ---: | --- |
| Component | 6 | Mobile, Desktop |
| Atomic | 207 | Mode 1 |
| Theme | 55 | Light, Dark |
| Frame | 3 | Medium, Small, Large, Xlarge |

변수 271개 중 조회 시점의 게시 상태는 `CURRENT` 6개, `UNPUBLISHED` 265개였다. Theme 변수 55개 중 41개는 두 모드 모두 별칭을 사용했고, 14개는 두 모드 모두 값을 직접 정의했다. 명명된 스타일은 페인트 250개, 텍스트 57개, 효과 7개, 그리드 5개였고 사용자 정의 애니메이션 스타일은 0개였다. 스타일별 ID와 이름은 전체 목록에 수록했다. 이 연결 환경은 스타일의 게시 상태 조회를 지원하지 않았다.

## 플러그인에 반영한 관찰

- **찾기와 적용.** 원본을 담은 페이지, 사용법을 설명하는 가이드, 인스턴스를 조합한 제품 예시가 각각 있다. 구분용 페이지에도 내부 에셋이 있었다. 페이지 이름이나 화면에 보이는 요소만으로 공개할 자산을 추정하면 이런 차이를 놓친다. [원본 컴포넌트](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16222-137705) · [제품 예시](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15851-41248)
- **편집 가능한 가이드.** Basic의 가로·세로 비율 표본을 각각 조회하자 원본 변형을 거쳐 서로 다른 Ratio 세트로 연결됐다. 문서 안에서 어떤 속성을 선택할지 배우고 바로 실제 인스턴스에서 시험할 수 있다. [Basic](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16248-4248411)
- **검색과 속성의 역할.** Button/Button은 용도·검색어 설명을 갖고 있으며, 48개 변형에서 종류·색상·크기·아이콘 전용·비활성 축을 제공한다. 레이블은 텍스트 속성, 앞뒤 아이콘 표시와 로딩은 불리언 속성이다. 변형 안에서 아이콘과 레이블의 채우기 바인딩도 확인했다. 이 수량을 다른 제품의 목표로 삼지 않고, 디자이너가 실제로 바꾸는 속성을 노출하는 기준으로 옮겼다. [버튼 원본](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16215-37602)
- **읽을 수 있는 밀도.** 기초 규칙은 역할을 비교하는 표본으로, 요소 가이드는 원칙·선택 가능한 속성·제품 예시 순서로 설명한다. Work는 제품 화면을 밝은 모드와 어두운 모드로 보여준다. 원본의 빈 구분 페이지나 준비 중인 목차는 산출물 요건에서 제외했다. [Foundation](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=3242-22217) · [Work](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=15851-41248)

## 확인 범위

전체 페이지 렌더는 구조와 배치 확인에 사용했다. 모든 세트와 변형, 독립 원본, 로컬 변수와 스타일의 목록을 조회했다. 세부 속성·바인딩·원본 연결은 위에 명시한 표본에서 확인했다. 18,746개 인스턴스의 개별 접근성, 상호작용과 외부 파일에서의 검색 가능성은 이 수치로 판정할 수 없다.

개선된 플러그인의 [출처 검사](../../skills/design-mode/playbooks/figma-library.md#verify-reuse)를 실제 Basic 페이지에 읽기 전용으로 실행했다. 가로·세로 표본 각각의 원본을 맞게 식별했고, 다른 패밀리 키와 일반 프레임을 실패로 분류했다. 같은 파일의 인스턴스에 원격 사용을 요구한 경우도 실패로 분류했다. 새 라이브러리 구축과 게시 후 소비 파일 재사용은 별도의 [인수 시나리오](../../skills/eval/cases.md#research-to-figma-assets-to-a-fresh-design-session)에 기술했다.

별도의 [기존 Figma 데모](../../demos/figma-brand/README.md)에서는 iOS, Material, shadcn 라이브러리의 인스턴스 9개에 같은 검사를 실행했다. 9개 모두 사전에 기록된 원격 원본 변형의 키와 일치했다. iOS 버튼에 Material의 키를 요구한 대조군은 실패했다. 배경 바인딩을 끊은 3개도 원본 인스턴스 관계는 유지하므로 출처 검사는 통과한다. 채우기 규칙 준수 여부는 데모의 별도 바인딩 검사로 판정한다.

## dsstack 파일 적용 결과 · 2026-12-11

[dsstack 시작 보드](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-1095)에서 Wanted 파운데이션·테마·요소·컴포넌트와 기존 iOS 27 가이드로 이동할 수 있다.

| 검사 | 실제 파일에서 확인한 결과 |
| --- | --- |
| 페이지와 캔버스 | 25개 페이지의 이름·순서와 36개 최상위 노드의 이름·유형·순서·좌표 일치 |
| 에셋 | 세트 350개, 독립 원본 41개, 변형 1,269개 일치. 두 파일에 동일한 [검사기](../../skills/build-system/scripts/read-page-inventory.js)를 실행해 전체 경로와 속성 레코드 1,660개를 대조 |
| 교체 속성 | 교체 속성 35개의 기본 대상과 권장 자산을 대응하는 원본에 따라 대조 |
| 숨은 상태와 중첩 연결 | iOS 확장을 분리하고 원본·대상 모두에서 숨은 자식까지 검사. 36개 루트 각각의 인스턴스 수 일치, 합계 47,284개. 메인 컴포넌트를 확인할 수 없었던 인스턴스 0개, dsstack으로 옮긴 Wanted 원본을 외부 키로 계속 참조하는 인스턴스 0개 |
| 변수 | 네 컬렉션의 변수 271개에 대해 모드별 값, 별칭 대상, 타입, 범위, 설명, 코드 구문과 게시 숨김 설정 일치 |
| 스타일 | 페인트 250개, 텍스트 57개, 효과 7개, 그리드 5개의 정의를 비교. 텍스트의 서체와 행간 및 페인트의 로컬 변수 참조 포함 |
| 화면 | 25개 페이지 렌더 확인. Semantic Color, Typography, Icon, Basic, Spacing, Decorate의 대응 프레임 6쌍을 같은 배율에서 비교. 렌더 크기는 같았고 미세한 픽셀 차이가 있었음 |
| iOS 27 확장 | 기존 보드 다섯 개를 원래 ID로 보존. 버튼·스위치 행·상세 행 3종을 포함해 Assets 패널에 394개 표시. 전체 파일에는 변수 289개와 스타일 323개가 있음 |

원본에서 사라진 기초 목차 대상은 dsstack의 Foundation으로 연결했다. 변경 이력에만 남아 있던 Modal/Popup은 해당 원본 변경 이력으로 연결했다. dsstack에 적용한 참조 문구의 하이퍼링크 61개를 다시 읽어 각 목적지를 확인했다.

기존 [iOS 예시 화면](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-624)에서 로컬 패턴을 사용하는 인스턴스 8개와 중첩된 Apple 원본의 키를 확인했다. 텍스트 대비는 라이트 6.64:1, 다크 4.98:1이었다. 이번 검증은 파일 내부에 적용한 디자인 시스템을 대상으로 했다.

검사기의 회귀 테스트는 저장소 루트에서 `node evals/wanted-figma/check-inventory.mjs`로 실행한다. 이름이 같은 형제 자산, 파일별 속성 ID, 바뀐 기본값, 빠진 변형, 명시적으로 보존한 확장을 검사한다.

## 0.4.0 연결 대조 · 2026-12-14

[Wanted Basic](https://www.figma.com/design/eKueaEzdv4PklnpIJpbt60/?node-id=16248-4248411)과 [dsstack Basic](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=6-57)에서 [원본 검사기](../../skills/build-system/scripts/inspect-origin.js)를 실행했다. 양쪽 페이지를 각각 활성화하고 제외 항목 없이 `readInstanceOrigins(page, [], 0, 48)`를 호출했다. 두 반환값에 `compareInstanceOrigins(source, target)`을 적용했다.

- 숨겨진 슬롯까지 양쪽 48개 중 46개는 배치와 원본 경로가 일치했다. 확인된 불일치는 0개이고 **2개는 미검증**이다. 이 결과는 Basic 한 페이지에 해당한다. 앞선 전체 파일 수량 대조로 나머지 페이지의 개별 원본 연결을 보증할 수 없다.
- 원본 `16293:136441`, `16293:168316`과 대상 `43:228`, `43:229`는 모두 같은 Button/Text 변형 키 `8aab213dc02aaad32f4bfb9af24c4e6e3d8008b9`를 반환했다. 원본에서 로컬 세트 `16215:38291`의 상위 페이지를 찾을 수 없고 대상은 원격 연결이다. 같은 이름의 현행 세트 `16693:156503`와 동일하다고 간주하거나 임의 교체하지 않았다. 해당 의존성을 유지할지 현행 세트에 대응시킬지 확인이 필요하다.

로컬에서 `node evals/wanted-figma/check-origins.mjs`를 실행하면 같은 이름의 다른 원본, 숨겨진 슬롯 교체, 연결 해제, 경로 누락, 페이지 분할과 조회 설정 복구를 재현할 수 있다.
