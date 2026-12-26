// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "ReleaseCheck",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [.library(name: "ReleaseCheck", targets: ["ReleaseCheck"])],
    targets: [
        .target(name: "ReleaseCheck"),
        .testTarget(name: "ReleaseCheckTests", dependencies: ["ReleaseCheck"])
    ]
)
