import Foundation

enum Language {
    case english, arabic

    var locale: Locale { Locale(identifier: self == .arabic ? "ar" : "en") }

    func text(_ english: String, _ arabic: String) -> String {
        self == .arabic ? arabic : english
    }
}

enum Check: CaseIterable {
    case launch, offline, localization, accessibility, distribution

    func title(in language: Language) -> String {
        switch self {
        case .launch: language.text("Fresh install", "تثبيت جديد")
        case .offline: language.text("Offline mode", "بدون اتصال")
        case .localization: language.text("Arabic layout", "الواجهة العربية")
        case .accessibility: language.text("Accessibility", "تسهيلات الاستخدام")
        case .distribution: language.text("Test build", "النسخة التجريبية")
        }
    }

    func detail(in language: Language) -> String {
        switch self {
        case .launch: language.text("Check the first launch", "تحقّق من التشغيل الأول")
        case .offline: language.text("Retry after reconnecting", "أعِد المحاولة بعد عودة الاتصال")
        case .localization: language.text("Inspect right-to-left screens", "راجِع اتجاه العناصر والنصوص")
        case .accessibility: language.text("Try the largest text size", "جرّب أكبر حجم للنص")
        case .distribution: language.text("Send the build to testers", "أرسِل النسخة إلى المختبرين")
        }
    }
}

struct Checklist {
    var language: Language = .english
    private(set) var completed: Set<Check> = []

    var progress: Double {
        Double(completed.count) / Double(Check.allCases.count)
    }

    var summary: String {
        let count = completed.count.formatted(.number.locale(language.locale))
        let total = Check.allCases.count.formatted(.number.locale(language.locale))
        return language.text("\(count) of \(total) complete", "اكتمل \(count) من \(total)")
    }

    mutating func toggle(_ item: Check) {
        if completed.remove(item) == nil { completed.insert(item) }
    }

    mutating func switchLanguage() {
        language = language == .arabic ? .english : .arabic
    }
}
