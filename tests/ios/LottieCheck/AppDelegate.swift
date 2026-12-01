// Renders exported ani-icons Lottie files in lottie-ios, frozen at chosen frames, on a fixed grid
// so screenshots can be compared pixel by pixel with the real icons.
// Launch arguments: -page N  -engine coreAnimation|mainThread
import Lottie
import UIKit

struct Cell: Decodable { let file: String; let frame: Double }

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
    let args = ProcessInfo.processInfo.arguments
    func arg(_ key: String) -> String? {
      guard let i = args.firstIndex(of: key), args.indices.contains(i + 1) else { return nil }
      return args[i + 1]
    }
    let page = Int(arg("-page") ?? "0") ?? 0
    let engineName = arg("-engine") ?? "coreAnimation"
    let engine: RenderingEngineOption = engineName == "mainThread" ? .mainThread : .coreAnimation

    let vc = UIViewController()
    vc.view.backgroundColor = .white
    let url = Bundle.main.url(forResource: "cells", withExtension: "json")!
    let pages = try! JSONDecoder().decode([[Cell]].self, from: Data(contentsOf: url))
    let cells = page < pages.count ? pages[page] : []

    let label = UILabel(frame: CGRect(x: 13, y: 70, width: 376, height: 20))
    label.text = "lottie-ios \(engineName) · page \(page)"
    label.font = .systemFont(ofSize: 12)
    label.textColor = .gray
    vc.view.addSubview(label)

    for (i, c) in cells.enumerated() {
      guard let animation = LottieAnimation.named(c.file) else { fatalError("missing \(c.file).json") }
      let v = LottieAnimationView(animation: animation, configuration: LottieConfiguration(renderingEngine: engine))
      v.frame = CGRect(x: 13 + (i % 6) * 64, y: 100 + (i / 6) * 64, width: 56, height: 56)
      v.contentMode = .scaleAspectFit
      v.currentFrame = c.frame
      vc.view.addSubview(v)
    }
    window = UIWindow(frame: UIScreen.main.bounds)
    window?.rootViewController = vc
    window?.makeKeyAndVisible()
    return true
  }
}
