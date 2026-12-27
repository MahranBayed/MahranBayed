<a href="https://mahranbayed.github.io/MahranBayed/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/orbit.png">
    <img src="assets/orbit.gif" width="100%" alt="Mahran Bayed, Senior iOS Engineer and Team Lead. Twelve app icons orbit an iPhone showing WaraqLens and NahlLens. Explore the interactive portfolio.">
  </picture>
</a>

[**App gallery**](https://mahranbayed.github.io/MahranBayed/) · [**ClipTrace**](#user-content-cliptrace) · [**Research**](#user-content-selected-research) · [**Book a call**](https://calendly.com/mahran-bayed/30min)

I’m a **Senior iOS Engineer and Team Lead** with 12+ years of experience building iPhone and iPad apps. I work in Swift, SwiftUI and UIKit, lead architecture reviews and help teams ship through the App Store.

## Apps built for the field

### NahlLens · Hive inspections

I worked on the camera and on-device vision features that help beekeepers inspect a hive frame. They can adjust the confidence threshold, review possible Varroa mites on screen and save the scan to that hive’s history. Inspections work offline and sync when the connection returns.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/#nahllens">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/nahllens.png">
      <img src="assets/nahllens.gif" width="600" alt="NahlLens on iPhone. Choose a hive, scan a frame for possible Varroa mites and review the hive’s inspection history.">
    </picture>
  </a>
</p>

[NahlLens on the App Store](https://apps.apple.com/us/app/nahllens-varroa-scanner/id6780807278) · [Preview](https://mahranbayed.github.io/MahranBayed/#nahllens)

### WaraqLens · Plant care

I designed and built the iOS camera flow for a guided three-leaf check. Gardeners rate each leaf and save the results in a journal for that plant. They can compare earlier checks and see care suggestions based on the latest entry.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/#waraqlens">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/waraqlens.png">
      <img src="assets/waraqlens.gif" width="600" alt="WaraqLens on iPhone. Pick a plant, rate three leaves and compare the results with earlier journal entries.">
    </picture>
  </a>
</p>

[WaraqLens on the App Store](https://apps.apple.com/us/app/waraqlens-plant-care/id6780795394) · [Preview](https://mahranbayed.github.io/MahranBayed/#waraqlens)

## Swift projects

### [ClipTrace](https://github.com/MahranBayed/ClipTrace)

I built ClipTrace to find moments in a video using spoken English and on-screen text. In the demo, **“Watering began at midday”** finds **“Drip irrigation started at noon”** at **00:12**. Tap the timestamp to check the original frame.

<p align="center">
  <a href="https://github.com/MahranBayed/ClipTrace">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/cliptrace.png">
      <img src="assets/cliptrace.gif" width="600" alt="ClipTrace on iPhone matches “Watering began at midday” to “Drip irrigation started at noon” and jumps to the matching video frame at 00:12.">
    </picture>
  </a>
</p>

The SwiftUI app combines keyword search with sentence embeddings. On supported devices, an AI agent can run one follow-up search and quote the source. The video stays on the device.

[Try the demos](https://github.com/MahranBayed/ClipTrace#try-it-in-xcode) · [Search agent](https://github.com/MahranBayed/ClipTrace/blob/main/Sources/ClipCore/VideoAgent.swift) · [Retrieval tests](https://github.com/MahranBayed/ClipTrace/blob/main/Tests/ClipCoreTests/HybridSearchTests.swift)

### [TrailQueue](https://github.com/MahranBayed/TrailQueue) · Offline sync

A hiker saves a note offline. When the phone reconnects, the server stores it but the reply gets lost. **Can the phone retry without creating a duplicate?**

A Swift actor tracks unconfirmed note IDs, and the simulated server recognizes retries. The tests pause a sync mid-request to check that a new note survives.

[Try the demo](https://github.com/MahranBayed/TrailQueue#try-it) · [Sync code](https://github.com/MahranBayed/TrailQueue/blob/main/Sources/TrailQueue/Notebook.swift) · [Concurrency tests](https://github.com/MahranBayed/TrailQueue/blob/main/Tests/TrailQueueTests/ConcurrencyTests.swift)

### [Release Check](ReleaseCheck/README.md) · Arabic and English

Check three items, then switch to Arabic. The layout flips right to left. **The same three items stay checked.** Each step has a stable ID, so both languages share one set of completed steps.

[Compare both screens](ReleaseCheck/README.md) · [SwiftUI code](ReleaseCheck/Sources/ReleaseCheck/ReleaseCheckView.swift) · [Tests](ReleaseCheck/Tests/ReleaseCheckTests/ChecklistTests.swift)

## Selected research

[**Google Scholar**](https://scholar.google.com/citations?hl=en&user=JdpaKBIAAAAJ) · [Research portfolio](https://mahranbayed.com/research/)

### Estimating pulse with an iPhone camera

For my bachelor’s project at Al-Azhar University–Gaza, I co-developed an iPhone app that estimated pulse rate. I used the camera to capture a sequence of fingertip images and tracked changes between frames to detect a pulse.

[University report, page 25 (Arabic, PDF)](https://www.alazhar.edu.ps/arabic/img/Annual_Report_2013_2014_ar__.pdf#page=25)

### Detecting plagiarism in Arabic and English

For my master’s thesis, I built a Delphi prototype that used sliding windows to compare passages in Arabic and English with sources it retrieved from the web. I measured precision, recall and granularity on simulated plagiarism cases.

[Read the thesis (PDF)](https://philpapers.org/archive/ALBIPD-2.pdf) · [2018 paper](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=JdpaKBIAAAAJ&citation_for_view=JdpaKBIAAAAJ:9yKSN-GCB0IC)

## How I can help

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/services.png">
  <img src="assets/services.gif" width="100%" alt="WaraqLens for SwiftUI camera apps, NahlLens for on-device AI, Ostazz for Arabic localization, Kidzooon for testing and launch support, and Reading Bubbles for offline games.">
</picture>

I build iOS camera features, integrate on-device AI and make apps work offline. I also modernize UIKit screens, adapt layouts for Arabic and English, and help teams test and ship releases.

[**Discuss an iOS project or role**](https://calendly.com/mahran-bayed/30min)
