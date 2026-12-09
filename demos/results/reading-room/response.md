`DESIGN.md`에서 승인한 `TO READ` 상태를 두 카드의 공통 `.status-badge` 클래스로 연결했습니다. [공통 CSS](project/styles/base.css)는 글자색 `--status-to-read-foreground` (`#476148`)와 배경색 `--status-to-read-background` (`#e2ebdd`)를 사용합니다. 카드별로 중복된 상태 스타일을 제거하고, `Archived`는 [DESIGN.md](project/DESIGN.md)에 미승인 아이디어로 남겼습니다.

**확인한 근거**
수정 전후 소스를 비교했습니다. 토큰을 실제 색상 값으로 치환했을 때 공통 클래스의 스타일 속성 9개가 두 카드의 기존 값과 모두 일치했습니다. [HTML](project/index.html)에서는 상태 클래스 이름 두 곳만 바뀌었고, `TO READ`를 포함한 카드 문구는 그대로였습니다.

**확인하지 못한 범위**
로컬 브라우저 실행이 샌드박스에서 차단됐고, WebKit 재실행은 자동 승인 검토에서 거부됐습니다. 수정 후 실제 화면과 브라우저의 최종 계산 스타일은 확인하지 못했습니다.
