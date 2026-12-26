import SwiftUI

public struct ReleaseCheckView: View {
    @State private var checklist = Checklist()
    @Environment(\.colorScheme) private var scheme

    public init() {}

    public var body: some View {
        ScrollView {
            ChecklistContent(list: $checklist)
                .frame(maxWidth: 540)
                .frame(maxWidth: .infinity)
        }
        .background(Palette(scheme: scheme).canvas.ignoresSafeArea())
    }
}

struct ChecklistContent: View {
    @Binding var list: Checklist
    @Environment(\.colorScheme) private var scheme
    @Environment(\.dynamicTypeSize) private var typeSize

    private var palette: Palette { Palette(scheme: scheme) }
    private var language: Language { list.language }

    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            header
            progressCard
            VStack(spacing: 10) {
                ForEach(Check.allCases, id: \.self) { item in
                    row(for: item)
                }
            }
        }
        .padding(20)
        .foregroundStyle(palette.ink)
        .environment(\.locale, language.locale)
        .environment(\.layoutDirection, language == .arabic ? .rightToLeft : .leftToRight)
    }

    private var header: some View {
        ViewThatFits(in: .horizontal) {
            HStack {
                title.fixedSize()
                Spacer(minLength: 8)
                languageButton.fixedSize()
            }
            VStack(alignment: .leading) {
                title
                languageButton
            }
        }
    }

    private var title: some View {
        Text(language.text("Release check", "مراجعة الإصدار"))
            .font(.system(.largeTitle, design: .rounded, weight: .bold))
            .accessibilityAddTraits(.isHeader)
    }

    private var languageButton: some View {
        Button(action: { list.switchLanguage() }) {
            Label(language.text("العربية", "English"), systemImage: "globe")
                .font(.body.weight(.semibold))
                .padding(.horizontal, 12)
                .frame(minHeight: 44)
                .background(palette.surface, in: Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(language.text("Switch to Arabic", "التبديل إلى الإنجليزية"))
    }

    private var progressCard: some View {
        let layout = typeSize.isAccessibilitySize
            ? AnyLayout(VStackLayout(alignment: .leading, spacing: 16))
            : AnyLayout(HStackLayout(spacing: 20))
        return layout {
            ZStack {
                Circle().stroke(.white.opacity(0.16), lineWidth: 8)
                Circle()
                    .trim(from: 0, to: list.progress)
                    .stroke(
                        LinearGradient(colors: [Palette.cyan, Palette.mint], startPoint: .top, endPoint: .bottom),
                        style: StrokeStyle(lineWidth: 8, lineCap: .round)
                    )
                    .rotationEffect(.degrees(-90))
                Image(systemName: list.progress == 1 ? "checkmark" : "paperplane.fill")
                    .font(.system(size: 28, weight: .bold))
                    .foregroundStyle(Palette.mint)
            }
            .frame(width: 70, height: 70)
            .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 6) {
                Text(language.text("Progress", "التقدّم"))
                    .font(.headline)
                    .foregroundStyle(Palette.mint)
                Text(list.summary)
                    .font(.system(.title2, design: .rounded, weight: .bold))
                    .foregroundStyle(.white)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(25)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(
            LinearGradient(colors: [Color(red: 0.04, green: 0.16, blue: 0.25),
                                    Color(red: 0.03, green: 0.26, blue: 0.30)],
                           startPoint: .topLeading, endPoint: .bottomTrailing),
            in: RoundedRectangle(cornerRadius: 24)
        )
        .accessibilityElement(children: .combine)
    }

    private func row(for item: Check) -> some View {
        let done = list.completed.contains(item)
        return Button(action: { list.toggle(item) }) {
            HStack(spacing: 14) {
                Image(systemName: done ? "checkmark.circle.fill" : "circle")
                    .font(.title)
                    .foregroundStyle(done ? palette.accent : palette.muted)
                    .accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 4) {
                    Text(item.title(in: language)).font(.headline)
                    Text(item.detail(in: language)).font(.body).foregroundStyle(palette.muted)
                }
                .multilineTextAlignment(.leading)
                .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 18)
            .padding(.vertical, 12)
            .frame(maxWidth: .infinity, minHeight: 80, alignment: .leading)
            .background(palette.surface, in: RoundedRectangle(cornerRadius: 18))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(item.title(in: language)). \(item.detail(in: language))")
        .accessibilityValue(done ? language.text("Done", "مكتمل") : language.text("Pending", "قيد الانتظار"))
    }
}

struct Palette {
    let scheme: ColorScheme
    static let mint = Color(red: 68/255, green: 240/255, blue: 206/255)
    static let cyan = Color(red: 34/255, green: 217/255, blue: 239/255)
    var canvas: Color {
        scheme == .dark ? Color(red: 4/255, green: 16/255, blue: 27/255)
                        : Color(red: 0.94, green: 0.96, blue: 0.98)
    }
    var surface: Color { scheme == .dark ? Color(red: 0.05, green: 0.13, blue: 0.19) : .white }
    var accent: Color { scheme == .dark ? Self.mint : Color(red: 0.0, green: 0.45, blue: 0.39) }
    var ink: Color { scheme == .dark ? .white : Color(red: 0.03, green: 0.1, blue: 0.17) }
    var muted: Color {
        scheme == .dark ? Color(red: 0.7, green: 0.8, blue: 0.85)
                        : Color(red: 0.29, green: 0.35, blue: 0.41)
    }
}

#Preview("Release check") {
    ReleaseCheckView()
}

#Preview("Arabic") {
    ChecklistContent(list: .constant(Checklist(language: .arabic)))
        .background(Palette(scheme: .dark).canvas)
        .preferredColorScheme(.dark)
}
