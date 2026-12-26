# Release Check

A SwiftUI demo for a five-step release checklist. Mark a few items complete, switch to Arabic, and watch the layout mirror while the same items stay checked.

[<img src="Previews/English.png" width="46%" alt="English in light mode with three of five items complete">](Previews/English.png)
[<img src="Previews/Arabic.png" width="46%" alt="Arabic in dark mode with the same three items complete and the checkmarks on the right">](Previews/Arabic.png)

[English screen](Previews/English.png) · [الشاشة العربية](Previews/Arabic.png)

## Try it

Open `Package.swift` in Xcode 16 or later on a Mac. Open [ReleaseCheckView.swift](Sources/ReleaseCheck/ReleaseCheckView.swift) and run the **Release check** preview in Live mode.

To use it in an iOS 17+ or macOS 14+ app, add this folder as a local Swift package, link the `ReleaseCheck` library to your app target and use this view.

```swift
import SwiftUI
import ReleaseCheck

struct ContentView: View {
    var body: some View {
        ReleaseCheckView()
    }
}
```

1. Tap **Fresh install** and **Offline mode**. The summary should read **2 of 5 complete**.
2. Tap **العربية**. The layout moves right to left and both checkmarks stay in place beside their translated labels.
3. Tap **بدون اتصال**, then **English**. Only **Fresh install** should remain checked.

Light and dark mode follow the system setting independently of language. Try increasing Dynamic Type or using VoiceOver to hear each item's state.

## How it works

[Checklist.swift](Sources/ReleaseCheck/Checklist.swift) stores a set of enum values. Each row has the same identity in both languages. The ring and count derive from that set, so they stay in sync when an item is reopened. SwiftUI applies the locale and layout direction to the checklist alone.

This is a manual checklist. All five items start unchecked. Progress lives in memory for the lifetime of the view. The demo uses no network, client data or third-party dependencies.

Run the [tests](Tests/ReleaseCheckTests/ChecklistTests.swift) from this directory on macOS with Xcode selected.

```sh
swift test
```
