# Mahran Bayed

**Senior iOS Engineer & Team Lead | On-Device AI, Agentic Systems & Product Engineering**

I’ve spent 12+ years building iPhone and iPad apps. I work in Swift, SwiftUI and UIKit, lead architecture reviews and help teams decide what to build next and when to ship to the App Store.

[**Book a call**](https://calendly.com/mahran-bayed/30min) · [App gallery](https://mahranbayed.github.io/MahranBayed/) · [Swift projects](#user-content-swift-projects) · [Research](#user-content-mobile-ai-research)

[**Try the AI playground**](https://mahranbayed.github.io/MahranBayed/playground/) · Search a video, plan a sprint, review a release or trace disk usage. The demos use indexed captions and local rules. The native apps show where on-device models fit.

<a href="https://mahranbayed.github.io/MahranBayed/watch/?project=orbit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/orbit.png">
    <img src="assets/orbit.gif" width="100%" alt="Open the app gallery player. Twelve app icons orbit an iPhone showing WaraqLens and NahlLens.">
  </picture>
</a>

## Apps built for the field

### NahlLens · Hive inspections

I worked on the camera and on-device vision features that help beekeepers inspect a hive frame. They can adjust the confidence threshold, review possible Varroa mites on screen and save the scan to that hive’s history. Inspections work offline and sync when the connection returns.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=nahllens">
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
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=waraqlens">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/waraqlens.png">
      <img src="assets/waraqlens.gif" width="600" alt="WaraqLens on iPhone. Pick a plant, rate three leaves and compare the results with earlier journal entries.">
    </picture>
  </a>
</p>

[WaraqLens on the App Store](https://apps.apple.com/us/app/waraqlens-plant-care/id6780795394) · [Preview](https://mahranbayed.github.io/MahranBayed/#waraqlens)

## Swift projects

### [AI playground · Try four demos](https://mahranbayed.github.io/MahranBayed/playground/)

Select **Soil moisture** to jump to the reading at **00:08**. Then try a one-day sprint, compare two builds or track down 6.8 GB of simulator growth. All four demos use sample data and run in your browser.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/playground/#walkthrough">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/ai-playground.png">
      <img src="assets/ai-playground.gif" width="600" alt="AI playground walkthrough. ClipTrace finds the soil reading, SprintTriage narrows a fix to an investigation, Release Check catches a duplicate note and BuildFootprint traces storage growth to poster snapshots.">
    </picture>
  </a>
</p>

### [ClipTrace](https://github.com/MahranBayed/ClipTrace)

I built ClipTrace to find moments in a video using spoken English and on-screen text. In the demo, **“Watering began at midday”** finds **“Drip irrigation started at noon”** at **00:12**. Tap the timestamp to check the original frame.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=cliptrace">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/cliptrace.png">
      <img src="assets/cliptrace.gif" width="600" alt="ClipTrace on iPhone matches “Watering began at midday” to “Drip irrigation started at noon” and jumps to the matching video frame at 00:12.">
    </picture>
  </a>
</p>

The SwiftUI app combines keyword search with sentence embeddings. On supported devices, an AI agent can run one follow-up search and quote the source. The video stays on the device.

[Browser demo](https://mahranbayed.github.io/MahranBayed/playground/#cliptrace) · [Run in Xcode](https://github.com/MahranBayed/ClipTrace#try-it-in-xcode) · [Search agent](https://github.com/MahranBayed/ClipTrace/blob/main/Sources/ClipCore/VideoAgent.swift) · [Retrieval tests](https://github.com/MahranBayed/ClipTrace/blob/main/Tests/ClipCoreTests/HybridSearchTests.swift)

### [SprintTriage](https://github.com/MahranBayed/SprintTriage)

**Six people want dark mode. Two can’t finish setup. Which gets the next three days?** In this fictional sprint, I’d fix the VoiceOver issue first so people can finish setup in either language. With just one day, I’d reproduce the issue and write a failing test.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=sprinttriage">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/sprinttriage.png">
      <img src="assets/sprinttriage.gif" width="600" alt="SprintTriage prioritizes a VoiceOver fix, narrows the plan to a one-day investigation and pauses when the test report is missing.">
    </picture>
  </a>
</p>

The SwiftUI app works offline. An optional on-device AI agent groups reports and checks evidence, estimates and existing work. The reviewer can correct a grouping, inspect the sources, approve a local ticket or undo it.

[Browser demo](https://mahranbayed.github.io/MahranBayed/playground/#sprinttriage) · [Run in Xcode](https://github.com/MahranBayed/SprintTriage#try-it-in-a-minute) · [Product decision](https://github.com/MahranBayed/SprintTriage/blob/main/Docs/Product-decision.md) · [Agent code](https://github.com/MahranBayed/SprintTriage/blob/main/Sources/TriageCore/Planner.swift) · [24-case evaluation](https://github.com/MahranBayed/SprintTriage/blob/main/Docs/Evaluation.md)

### [Release Check Agent](https://github.com/MahranBayed/ReleaseCheckAgent)

**Would you ship a build that passed all five manual checks?** In this iPhone demo, a sync retry saves four notes instead of three. I built a SwiftUI review screen in English and Arabic that shows the duplicate and puts the build on hold.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=release-check-agent">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/release-check-agent.png">
      <img src="assets/release-check-agent.gif" width="600" alt="Release Check Agent holds build 42 after a duplicate note, requests a missing report and sends build 43 for human review.">
    </picture>
  </a>
</p>

On supported devices, an AI agent can read the test report and suggest a next step. Swift checks the recommendation against the evidence. Only the reviewer can record approval.

[Browser demo](https://mahranbayed.github.io/MahranBayed/playground/#releasecheckagent) · [Run in Xcode](https://github.com/MahranBayed/ReleaseCheckAgent#try-it-in-a-minute) · [Release plan](https://github.com/MahranBayed/ReleaseCheckAgent/blob/main/Docs/Release-plan.md) · [Agent code](https://github.com/MahranBayed/ReleaseCheckAgent/blob/main/Sources/ReviewCore/AIAdvisor.swift) · [Tests](https://github.com/MahranBayed/ReleaseCheckAgent/tree/main/Tests/ReviewCoreTests)

### [Release Check](ReleaseCheck/README.md) · English and Arabic

I built this five-step SwiftUI checklist before Release Check Agent. Switch to Arabic and the layout flips right to left. The same items stay checked because both languages share stable IDs.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=release-check">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/docs/watch/media/release-check.png">
      <img src="docs/watch/media/release-check.gif" width="600" alt="Release Check switches to Arabic with two items checked. After the user clears Offline mode and returns to English, Fresh install stays checked.">
    </picture>
  </a>
</p>

[Compare both screens](ReleaseCheck/README.md) · [SwiftUI code](ReleaseCheck/Sources/ReleaseCheck/ReleaseCheckView.swift) · [Tests](ReleaseCheck/Tests/ReleaseCheckTests/ChecklistTests.swift)

### [BuildFootprint](https://github.com/MahranBayed/BuildFootprint)

**Where did 7.7 GB go overnight?** In this sample scan, iOS Simulator poster snapshots grew by **6.8 GB**. The app’s own data used just **20 MB**.

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=buildfootprint">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/buildfootprint.png">
      <img src="assets/buildfootprint.gif" width="600" alt="Open the BuildFootprint player. A sample Mac shows memory and disk readings, 6.8 GB of simulator snapshot growth and a read-only review of Xcode build files.">
    </picture>
  </a>
</p>

I built a native macOS app and CLI around one read-only Swift scanner. The dashboard shows memory pressure, swap and disk space without a folder scan. Cleanup review lets you inspect build caches, simulators and Git worktrees before deciding what to keep.

[Browser demo](https://mahranbayed.github.io/MahranBayed/playground/#buildfootprint) · [Build the app](https://github.com/MahranBayed/BuildFootprint#build-and-run) · [CLI examples](https://github.com/MahranBayed/BuildFootprint#cli-examples) · [Scanner design and privacy](https://github.com/MahranBayed/BuildFootprint/blob/main/Docs/Decisions.md) · [Tests](https://github.com/MahranBayed/BuildFootprint/tree/main/Tests/FootprintCoreTests)

### [TrailQueue](https://github.com/MahranBayed/TrailQueue) · Offline sync

A hiker saves a note offline. When the phone reconnects, the server stores it but the reply gets lost. **Can the phone retry without creating a duplicate?**

<p align="center">
  <a href="https://mahranbayed.github.io/MahranBayed/watch/?project=trailqueue">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/docs/watch/media/trailqueue.png">
      <img src="docs/watch/media/trailqueue.gif" width="600" alt="TrailQueue retries a note after losing the server reply. The pending count drops from one to zero and the server still has exactly three notes.">
    </picture>
  </a>
</p>

A Swift actor tracks unconfirmed note IDs, and the simulated server recognizes retries. The tests pause a sync mid-request to check that a new note survives.

[Try the demo](https://github.com/MahranBayed/TrailQueue#try-it) · [Sync code](https://github.com/MahranBayed/TrailQueue/blob/main/Sources/TrailQueue/Notebook.swift) · [Concurrency tests](https://github.com/MahranBayed/TrailQueue/blob/main/Tests/TrailQueueTests/ConcurrencyTests.swift)

## Mobile AI Research

Can a phone find the right evidence and interpret it correctly? I tested video retrieval and on-device inference separately using synthetic examples on a Mac.

- In [**ClipTrace**](https://github.com/MahranBayed/ClipTrace#pilot-results), I compared three ways to select frames for text recognition and checked whether the first search result landed in the right scene. Checking small areas caught a one-second change from 32% to 38% that averaging across the frame missed.
- In [**SprintTriage**](https://github.com/MahranBayed/SprintTriage/blob/main/Docs/Evaluation.md), I compared ranking by popularity, Swift rules and an on-device model across 24 cases. I checked decisions, missed accessibility blockers and citations. Twice, the model cited a report of successful navigation as evidence of a blocker.

For future PhD research, I’d like to study when a phone has enough evidence to answer. My [proposed iPhone study](https://github.com/MahranBayed/ClipTrace/blob/main/Docs/Study.md) would measure missed events, unsupported answers, latency, memory and energy use on unseen videos.

## Selected research

[**Google Scholar**](https://scholar.google.com/citations?hl=en&user=JdpaKBIAAAAJ) · [Research portfolio](https://mahranbayed.com/research/)

### Estimating pulse with an iPhone camera

For my bachelor’s project at Al-Azhar University–Gaza, I co-developed an iPhone app that estimated pulse rate. I used the camera to capture a sequence of fingertip images and tracked changes between frames to detect a pulse.

[University report, page 25 (Arabic, PDF)](https://www.alazhar.edu.ps/arabic/img/Annual_Report_2013_2014_ar__.pdf#page=25)

### Detecting plagiarism in Arabic and English

For my master’s thesis, I built a Delphi prototype that used sliding windows to compare passages in Arabic and English with sources it retrieved from the web. I measured precision, recall and granularity on simulated plagiarism cases.

[Read the thesis (PDF)](https://philpapers.org/archive/ALBIPD-2.pdf) · [2018 paper](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=JdpaKBIAAAAJ&citation_for_view=JdpaKBIAAAAJ:9yKSN-GCB0IC)

## How I can help

<a href="https://mahranbayed.github.io/MahranBayed/watch/?project=services">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MahranBayed/MahranBayed/main/assets/services.png">
    <img src="assets/services.gif" width="100%" alt="Open the iOS services player. WaraqLens for SwiftUI camera apps, NahlLens for on-device AI, Ostazz for Arabic localization, Kidzooon for testing and launch support, and Reading Bubbles for offline games.">
  </picture>
</a>

I build iOS camera features, integrate on-device AI and make apps work offline. I also modernize UIKit screens, adapt layouts for Arabic and English, and help teams test and ship releases.

[**Discuss an iOS project or role**](https://calendly.com/mahran-bayed/30min)
