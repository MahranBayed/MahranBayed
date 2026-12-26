[![Mahran Bayed, Senior iOS Engineer and Team Lead. An iPhone running WaraqLens surrounded by app icons. Open the interactive portfolio.](assets/orbit.png)](https://mahranbayed.github.io/MahranBayed/)

[**Explore 13 apps and 2 Swift demos**](https://mahranbayed.github.io/MahranBayed/) · [**Schedule a conversation**](https://calendly.com/mahran-bayed/30min)

I’m a **Senior iOS Engineer and Team Lead** with 12+ years of experience building iPhone and iPad apps. I work in Swift, SwiftUI and UIKit, lead architecture reviews and help teams get releases through App Store review.

I built the camera flow in [WaraqLens](https://apps.apple.com/us/app/waraqlens-plant-care/id6780795394) so people can identify a plant from a leaf photo. I’ve also built Arabic classroom screens and iOS controls that show whether a connected light or door actually changed state.

## Swift projects

### [TrailQueue](https://github.com/MahranBayed/TrailQueue) · Offline sync

A hiker saves a note offline. When the phone reconnects, the server stores it but the reply gets lost. **Can the phone retry without creating a duplicate?**

The journal saves a stable ID with each note. A Swift actor tracks unconfirmed IDs, and the simulated server recognizes retries. The tests pause a sync mid-request to check that a new note survives.

[Try the demo](https://github.com/MahranBayed/TrailQueue#try-it) · [Sync code](https://github.com/MahranBayed/TrailQueue/blob/main/Sources/TrailQueue/Notebook.swift) · [Concurrency tests](https://github.com/MahranBayed/TrailQueue/blob/main/Tests/TrailQueueTests/ConcurrencyTests.swift)

### [Release Check](ReleaseCheck/README.md) · Arabic and English

Check three items, then switch to Arabic. The layout flips right to left. **The same three items stay checked.**

Each step has an ID that stays the same across languages. The progress ring and count both read from the same set of completed steps.

[Compare both screens](ReleaseCheck/README.md) · [SwiftUI code](ReleaseCheck/Sources/ReleaseCheck/ReleaseCheckView.swift) · [Tests](ReleaseCheck/Tests/ReleaseCheckTests/ChecklistTests.swift)
