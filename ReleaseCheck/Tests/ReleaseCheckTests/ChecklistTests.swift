import Testing
@testable import ReleaseCheck

@Test func switchingLanguagePreservesSelections() {
    var list = Checklist()
    list.toggle(.offline)
    list.toggle(.localization)
    let english = list.summary
    list.switchLanguage()
    #expect(list.language == .arabic)
    #expect(list.completed == [.offline, .localization])
    #expect(list.summary != english)
    list.toggle(.offline)
    list.switchLanguage()
    #expect(list.language == .english)
    #expect(list.completed == [.localization])
}

@Test func progressTracksCompletionAndReopening() {
    var list = Checklist()
    #expect(list.progress == 0)
    for item in Check.allCases { list.toggle(item) }
    #expect(list.progress == 1)
    list.toggle(.launch)
    #expect(list.progress == Double(Check.allCases.count - 1) / Double(Check.allCases.count))
    list.toggle(.launch)
    #expect(list.progress == 1)
}
