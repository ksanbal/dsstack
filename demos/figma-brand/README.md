# Figma에서 커스텀 키컬러 검증

[편집 가능한 Figma 검증 보드](https://www.figma.com/design/ogsrjEAWUTJg42Br4geKpT/?node-id=1-650)에는 시스템별로 라이트, 다크, 라이트 고정색 표본이 있다. 각 행의 버튼 세 개는 같은 게시 컴포넌트의 인스턴스다. 우측 표본은 컴포넌트 연결을 유지한 채 배경색 바인딩만 고의로 끊었다.

| Figma 라이브러리 | 사용한 버튼 | 파일에서 승인한 배경 / 글자 역할 | 정상 라이트 · 다크 | 고정색 대조군 |
| --- | --- | --- | --- | --- |
| iOS and iPadOS 27 | Button - Content Area / Large / Bordered - Prominent / Title only | `iOS/tint` / `iOS/onTint` | 1:658 · 1:662 | 1:666 |
| Material 3 Design Kit | Button / Round / Small / Enabled | `Material/primary` / `Material/onPrimary` | 1:673 · 1:682 | 1:690 |
| @shadcn/ui - Design System (Community) | button / default / Default | `shadcn/primary` / `shadcn/primary-foreground` | 1:701 · 1:705 | 1:709 |

## 관찰 결과

- 라이트 배경은 `#006B63`, 글자는 `#FFFFFF`로 대비가 **6.40:1**이었다. 다크 배경은 `#67D8C8`, 글자는 `#002C28`로 **8.80:1**이었다. 일반 레이블의 실험 합격선은 4.5:1이었다. 다크 색은 이 데모에서 지정한 값이다.
- 팔레트의 라이트·다크 값을 각각 `#814276`과 `#ECB9DE`로 바꾸자 정상 인스턴스 6개가 바뀌었다. 세 대조군은 초기 화면에서 정상 라이트 버튼과 픽셀이 완전히 같았지만 배경 변수 참조가 없었고, 색상 변경 뒤에도 `#006B63`을 유지했다.
- 두 Figma PNG의 픽셀 차이는 정상 버튼 6개 안에서만 발생했다. 표면과 오류 색상은 유지됐다. 복구 후 새로 읽은 변수·인스턴스 정보와 새로 내보낸 PNG가 모두 시작 상태와 일치했다.
- 아홉 표본 모두 Figma에서 원본의 `remote` 값과 게시 키를 확인했다. shadcn은 커뮤니티 라이브러리이며 초기 로컬 시제품은 최종 보드와 판정에서 제외했다.

[승인 테마 화면](theme.png) · [키컬러 교체 화면](substitution.png) · [세 상태의 Figma 속성값과 노드 ID](observations.json) · [설치된 dsstack의 감사 답변](audit.md)

Codex에 설치한 dsstack 0.1.0의 `lint`는 Figma 메타데이터와 변수 정의를 직접 조회해 정상 6개와 배경 바인딩 누락 3개를 구별했다. 비대화형 감사 세션에서는 원본 키 조회에 필요한 도구 승인을 받을 수 없어 게시 출처를 미검증으로 표시했다. 상위 세션에서 Figma API로 원본 키와 원격 컴포넌트 여부를 별도로 확인했다. 치환과 복구는 감사 세션에 전달한 관측 기록이다.

## 재현

2026-12-14에 0.4.0의 [원본 검사기](../../skills/build-system/scripts/inspect-origin.js)와 [채우기 검사기](../../skills/build-system/scripts/inspect-material.js)를 기존 보드에서 읽기 전용으로 실행했다. 저장한 변형 키를 기준으로 `inspectOrigin(instanceId, mainKey, true)`가 9개 모두 통과했다. 시스템별 라이트 정상 표본의 의미 변수 ID를 기준으로 실제 배경과 글자 레이어에 `hasOpaqueBoundFill`을 적용했다. 글자 9개와 배경 6개는 통과했고 배경을 고정한 `1:666`, `1:690`, `1:709`만 실패했다. 이번 실행에서 팔레트를 변경하지 않았다.

Pillow가 설치된 Python 환경에서 저장소 루트의 다음 명령을 실행한다. 저장된 Figma 원본 키, 의미 역할, 글자 대비, 실제 픽셀 및 복구 기록을 검사한다.

```sh
python3 demos/figma-brand/verify.py
```

Figma에서 반복하려면 보드의 원본 파일을 복제한 뒤 `Brand palette` 컬렉션의 `teal`과 `mint`를 변경한다. 세 행에서 인스턴스가 연결된 원본과 배경·글자 변수 속성을 확인한다. 고정색 대조군만 배경 변경을 따르지 않아야 한다. 팔레트를 원래 값으로 복구한 뒤, Codex에서 `$dsstack:lint`와 해당 보드 링크로 감사를 요청한다.

이 검증은 파일 안에서 인스턴스에 적용한 프로젝트 테마와 활성 버튼 기본 상태를 다룬다. 라이브러리 원본 전체의 재테마, 모든 상호작용 상태, iOS·Android·브라우저 런타임은 범위 밖이다. 공식 디자인 자료와 역할 정의는 [Apple Design Resources](https://developer.apple.com/design/resources/), [Material 색상 역할](https://m3.material.io/styles/color/the-color-system/), [shadcn 테마](https://ui.shadcn.com/docs/theming), [shadcn의 Figma 커뮤니티 키트 안내](https://ui.shadcn.com/docs/figma)에서 확인할 수 있다.
