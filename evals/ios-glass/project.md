# dsstack iOS project handoff

The first five dsstack pages are the project index, foundations, component sources, guidelines, and product examples. The Wanted pages provide a reference for documentation depth. Their original assets are available for inspection.

| iPhone role | Canonical asset and choices |
| --- | --- |
| Switch between the three main destinations | `dsstack/Primary tabs`. Set `Destination` to 발견, 보관함 or 설정. The native source is Apple iOS and iPadOS 27, Tab Bar - iPhone. |
| Search within the library | `dsstack/Library search`. Set `Input` to Idle or Editing. Apple Toolbar - Bottom - iPhone supplies Search and Search with Focus. The dedicated search view uses the bottom area for the search field. |
| Perform the primary action in content | `dsstack/Action button`. Use an explicit verb. |
| Display a setting or its current value | `dsstack/Switch row` for immediate changes, `dsstack/Detail row` for a read-only value. |

Both bottom bars float over scrollable content. `Transparency=Standard` uses the Apple material. `Transparency=Reduced` uses an opaque project surface with the same controls. Set the project and Apple appearances on the parent. Use project text roles, spacing and content surfaces for the reading list. Reserve the bottom safe area and sufficient end padding to reveal the last item. The iOS runtime owns system accessibility changes, VoiceOver announcements, keyboard and scrolling behavior.

[File](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/) · [Project component sources](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=89-55) · [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials)
