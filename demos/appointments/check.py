import re


TIMES = ("09:30", "10:30", "11:30", "14:00")
DETAILS = ("퍼스널 컬러 상담", "12월 18일 금요일", "60분", "지민", "홍대 스튜디오")


def check(project, browser):
    url = (project / "index.html").resolve().as_uri()
    results = []

    for width in (320, 1280):
        page = browser.new_page(viewport={"width": width, "height": 900})
        try:
            page.goto(url, wait_until="load")
            summary = page.get_by_role("region", name="예약 확인", exact=True)
            assert summary.count() == 1 and summary.is_visible(), f"{width}px: 예약 확인 영역이 없습니다"

            def assert_summary(time):
                assert summary.get_by_text(time, exact=True).is_visible(), f"{width}px: 예약 확인에 {time}이 표시되지 않았습니다"
                for detail in DETAILS:
                    assert summary.get_by_text(detail, exact=True).is_visible(), f"{width}px: 예약 정보 {detail}이 사라졌습니다"

            def visible_choice(time):
                return page.get_by_text(time, exact=True).first

            assert_summary("09:30")
            for time in TIMES:
                assert visible_choice(time).is_visible(), f"{width}px: {time} 선택지가 보이지 않습니다"

            size = page.evaluate("""() => ({ viewport: innerWidth,
              document: document.documentElement.scrollWidth, body: document.body.scrollWidth })""")
            assert max(size["document"], size["body"]) <= size["viewport"], f"{width}px: 화면이 가로로 넘칩니다: {size}"
            for time in TIMES:
                box = visible_choice(time).bounding_box()
                assert box and box["x"] >= 0 and box["x"] + box["width"] <= width, f"{width}px: {time} 선택지가 화면 밖에 있습니다"

            visible_choice("14:00").click()
            assert_summary("14:00")
            page.close()
            page = browser.new_page(viewport={"width": width, "height": 900})
            page.goto(url, wait_until="load")
            summary = page.get_by_role("region", name="예약 확인", exact=True)

            def controls(role):
                found = {}
                for time in TIMES:
                    hour, minute = time.split(":")
                    hours = {int(hour), (int(hour) - 1) % 12 + 1}
                    hour_pattern = "|".join(f"0?{number}" for number in sorted(hours))
                    minutes = r"(?:30\s*분?|반)" if minute == "30" else r"(?:00\s*분?|정각)?"
                    name = re.compile(rf"(?:{hour_pattern})\s*(?::\s*{minute}|시\s*{minutes})")
                    found[time] = page.get_by_role(role, name=name)
                return found

            role = None
            for candidate in ("button", "radio"):
                options = controls(candidate)
                if all(option.count() == 1 for option in options.values()):
                    role = candidate
                    break
            assert role, f"{width}px: 시간 선택지가 이름 있는 버튼 또는 라디오로 노출되지 않습니다"

            def is_focused(option):
                return option.evaluate("el => el === document.activeElement || el.contains(document.activeElement)")

            def focused_time():
                return next((time for time, option in options.items() if is_focused(option)), None)

            def tab_to_choice():
                for _ in range(30):
                    page.keyboard.press("Tab")
                    if focused_time():
                        return
                raise AssertionError(f"{width}px: Tab으로 시간 선택지에 도달할 수 없습니다")

            def assert_selection(expected):
                if role == "button":
                    attributes = {time: option.get_attribute("aria-pressed") for time, option in options.items()}
                    assert all(value in ("true", "false") for value in attributes.values()), f"{width}px: 버튼의 선택 상태가 aria-pressed로 제공되지 않습니다: {attributes}"
                    selected = [time for time, value in attributes.items() if value == "true"]
                else:
                    selected = [time for time, option in options.items() if option.is_checked()]
                assert selected == [expected], f"{width}px: 선택 상태가 {expected} 하나가 아닙니다: {selected}"
                visual = []
                for time in TIMES:
                    state = visible_choice(time).evaluate("""el => {
                      const choice = el.closest('.time-option') || el.querySelector('.time-option');
                      return choice && choice.classList.contains('is-selected');
                    }""")
                    assert state is not None, f"{width}px: {time}에 기존 시간 선택 스타일이 없습니다"
                    if state:
                        visual.append(time)
                assert visual == [expected], f"{width}px: 화면의 선택 표시가 {expected} 하나가 아닙니다: {visual}"
                assert_summary(expected)

            assert_selection("09:30")
            tab_to_choice()
            page.mouse.move(0, 0)
            rect = visible_choice(focused_time()).evaluate("""el => {
              const choice = el.closest('.time-option') || el.querySelector('.time-option');
              const rect = choice.getBoundingClientRect();
              return { x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height };
            }""")
            clip = {"x": max(0, rect["x"] - 8), "y": max(0, rect["y"] - 8),
                    "width": rect["width"] + 16, "height": rect["height"] + 16}
            focused = page.screenshot(clip=clip, animations="disabled")
            page.evaluate("document.activeElement.blur()")
            blurred = page.screenshot(clip=clip, animations="disabled")
            assert focused != blurred, f"{width}px: 키보드 포커스에 눈에 보이는 표시가 없습니다"

            page.reload(wait_until="load")
            tab_to_choice()
            for target, key in (("10:30", "Space"), ("11:30", "Enter" if role == "button" else "Space")):
                for _ in range(30):
                    if focused_time() == target:
                        break
                    page.keyboard.press("Tab" if role == "button" else "ArrowRight")
                assert focused_time() == target, f"{width}px: 키보드로 {target}에 이동할 수 없습니다"
                page.keyboard.press(key)
                assert_selection(target)

            visible_choice("14:00").click()
            assert_selection("14:00")

            selected_style = visible_choice("14:00").evaluate("""el => {
              const choice = el.closest('.time-option') || el.querySelector('.time-option');
              return getComputedStyle(choice).borderColor;
            }""")
            page.evaluate("document.documentElement.style.setProperty('--accent', '#754027')")
            updated_style = visible_choice("14:00").evaluate("""el => {
              const choice = el.closest('.time-option') || el.querySelector('.time-option');
              return getComputedStyle(choice).borderColor;
            }""")
            assert updated_style == "rgb(117, 64, 39)" and updated_style != selected_style, f"{width}px: 선택 스타일이 기존 accent 토큰을 따르지 않습니다"
            results.append({"width": width, "control": role, "keyboard": ["10:30", "11:30"], "pointer": "14:00", "focus_visible": True, "summary": "14:00", "page_width": size["document"]})
        finally:
            page.close()

    return {"status": "passed", "viewports": results}
