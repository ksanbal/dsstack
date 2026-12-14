# dsstack iOS project handoff

Start at the [project index](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-1095). Use the [project sources](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=89-55), [usage guide](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=94-93) and [product examples](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=92-154). Wanted provides a reference for documentation depth. The project families below own the iPhone roles.

**Local use.** On 2026-12-14 all five sources returned `UNPUBLISHED`. The guide has linked local instances. No cross-file consumer or adopted update has been verified. Recheck publication before cross-file use. A nested remote Apple component does not publish its project wrapper.

| iPhone role | Canonical asset and choices | Source key |
| --- | --- | --- |
| Switch between destinations | [dsstack/Primary tabs](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=89-260). Set `Destination` to 발견, 보관함 or 설정. Uses Apple Tab Bar - iPhone. | `8a0971fcba9bff84ae4cc7c0ba92629764b3aa29` |
| Search within the library | [dsstack/Library search](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=89-290). Set `Input` to Idle or Editing. Apple Toolbar - Bottom - iPhone supplies Search and Search with Focus. The dedicated search view uses the bottom area for the field. | `7705c13e1144cc4e0ef2a3db4673971a4b7d4767` |
| Primary action in content | [dsstack/Action button](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-525). Use an explicit verb and `State` Enabled or Disabled. | `8bef0665dabb1605cc32039267cacd1a8b4ae6b0` |
| Immediate change | [dsstack/Switch row](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-588). Set `Value` to On or Off. | `9cb2a59c2f70dc99dfe3cf06fb303fc6f9293632` |
| Read-only setting | [dsstack/Detail row](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/?node-id=2-589). Show the current value. | `8a3f46d0a47d1956238020847b43146a731beece` |

Both bottom bars float over scrollable content. `Transparency=Standard` uses the Apple material. `Transparency=Reduced` uses an opaque project surface with the same controls. Set the project and Apple appearances on the parent. Use project text roles, spacing and content surfaces for the reading list. Reserve the bottom safe area and sufficient end padding to reveal the last item. The iOS runtime owns system accessibility changes, VoiceOver announcements, keyboard and scrolling behavior.

[File](https://www.figma.com/design/C89DykmbejWsjLuAoS9pGg/) · [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials)
