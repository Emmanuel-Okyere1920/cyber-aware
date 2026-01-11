export default function App(){
  return <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display overflow-x-hidden antialiased">
    <div className="relative flex min-h-screen w-full flex-col group/design-root">

<nav className="sticky top-0 z-50 w-full border-b border-[#234832] bg-background-dark/95 backdrop-blur-md">
<div className="layout-container flex justify-center">
<div className="px-4 md:px-10 py-3 w-full max-w-[1200px]">
<div className="flex items-center justify-between whitespace-nowrap">
<div className="flex items-center gap-3 text-white">
<div className="size-8 flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-3xl">shield_lock</span>
</div>
<h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">CyberAware</h2>
</div>
<div className="hidden md:flex flex-1 justify-end gap-8 items-center">
<div className="flex items-center gap-9">
<a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#threats">Threats</a>
<a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#practices">Safety Practices</a>
<a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#resources">Resources</a>
</div>
<button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-opacity-90 transition-all text-background-dark text-sm font-bold leading-normal tracking-[0.015em]">
<span className="truncate">Report Incident</span>
</button>
</div>

<div className="md:hidden text-white">
<span className="material-symbols-outlined">menu</span>
</div>
</div>
</div>
</div>
</nav>

<section className="flex flex-col items-center justify-center px-4 py-10 md:px-40">
<div className="w-full max-w-[960px]">
<div className="@container">
<div className="@[480px]:p-4">
<div
  className="relative flex min-h-[480px] flex-col gap-6 overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat @[480px]:gap-8 items-center justify-center p-8 text-center"
  data-alt="Abstract digital security lock with glowing data streams in green and dark tones"
  style={{
    backgroundImage: `linear-gradient(
      rgba(16, 34, 23, 0.8) 0%,
      rgba(16, 34, 23, 0.6) 100%
    ), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIlY6jdTiWYP_yPp4pm_AXBdRi4Ai5SDvXGJehVCjRMYfSZDHJE6cT8LjJ8qZBD0Pxo7Vhy_dez8yloASIkkwp65sF7bVygSZwGlJOqtIMqy8aAimGIixFTzP3S6aOlihQc-9GPn6rkCEEJuF0d9OPKBUgqEJiPWWMZQHLyf_52UqfxF1jka6vDEXl-VlA_uWsWewGUqDqb_gl-fWlJenhWhfJqFFUM7UzraeEOCO_OjTjGgqG-inJrjkSqZi6b1brVgkpjFn89KM")`,
  }}
>

<div className="absolute inset-0 bg-black/40"></div>
<div className="relative z-10 flex flex-col gap-4 max-w-2xl">
<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl">
                                    Secure Our Future.<br/><span className="text-primary">Stay Cyber Aware.</span>
</h1>
<h2 className="text-gray-200 text-sm font-normal leading-relaxed @[480px]:text-lg">
                                    Protecting our company's data starts with you. Learn to identify the threats lurking in the digital shadows and take action before it's too late.
                                </h2>
</div>
<div className="relative z-10 flex gap-4">
<a className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] hover:scale-105 transition-transform" href="#threats">
<span className="truncate">Explore Threats</span>
</a>
</div>
</div>
</div>
</div>
</div>
</section>

<section className="flex flex-col items-center justify-center px-4 py-10 md:px-40" id="threats">
<div className="w-full max-w-[960px]">
<div className="flex flex-col gap-10 px-4 py-4 @container">
<div className="flex flex-col gap-4">
<h2 className="text-primary text-sm font-bold uppercase tracking-wider">Risk Analysis</h2>
<h1 className="text-black dark:text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl max-w-[720px]">
                            The Cyber Threat Landscape
                        </h1>
<p className="text-gray-400 text-base font-normal leading-normal max-w-[720px]">
                            Be vigilant against these common attack vectors used by cybercriminals. Hover over cards to learn more.
                        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

<div className="group flex flex-col gap-4 rounded-xl border border-[#326747] bg-[#193324] p-6 hover:border-primary/50 transition-colors cursor-default">
<div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
<span className="material-symbols-outlined">mail</span>
</div>
<div className="flex flex-col gap-2">
<h3 className="text-white text-xl font-bold leading-tight">Phishing</h3>
<p className="text-[#92c9a8] text-sm font-normal leading-relaxed">
                                    Deceptive emails aiming to steal credentials. Watch for urgent language and mismatched sender addresses.
                                </p>
</div>
</div>

<div className="group flex flex-col gap-4 rounded-xl border border-[#326747] bg-[#193324] p-6 hover:border-primary/50 transition-colors cursor-default">
<div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
<span className="material-symbols-outlined">smartphone</span>
</div>
<div className="flex flex-col gap-2">
<h3 className="text-white text-xl font-bold leading-tight">Mobile Fraud</h3>
<p className="text-[#92c9a8] text-sm font-normal leading-relaxed">
                                    Attacks targeting transaction PINs and wallets. Never share OTPs or PINs over the phone.
                                </p>
</div>
</div>

<div className="group flex flex-col gap-4 rounded-xl border border-[#326747] bg-[#193324] p-6 hover:border-primary/50 transition-colors cursor-default">
<div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
<span className="material-symbols-outlined">group</span>
</div>
<div className="flex flex-col gap-2">
<h3 className="text-white text-xl font-bold leading-tight">Social Hijacking</h3>
<p className="text-[#92c9a8] text-sm font-normal leading-relaxed">
                                    Unauthorized access to social media accounts. Use 2FA to prevent account takeovers.
                                </p>
</div>
</div>

<div className="group flex flex-col gap-4 rounded-xl border border-[#326747] bg-[#193324] p-6 hover:border-primary/50 transition-colors cursor-default">
<div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
<span className="material-symbols-outlined">monetization_on</span>
</div>
<div className="flex flex-col gap-2">
<h3 className="text-white text-xl font-bold leading-tight">Fake Scams</h3>
<p className="text-[#92c9a8] text-sm font-normal leading-relaxed">
                                    Fake job offers and investment schemes promising unrealistic returns.
                                </p>
</div>
</div>

<div className="group flex flex-col gap-4 rounded-xl border border-[#326747] bg-[#193324] p-6 hover:border-primary/50 transition-colors cursor-default">
<div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
<span className="material-symbols-outlined">bug_report</span>
</div>
<div className="flex flex-col gap-2">
<h3 className="text-white text-xl font-bold leading-tight">Malware</h3>
<p className="text-[#92c9a8] text-sm font-normal leading-relaxed">
                                    Malicious software from suspicious downloads. Only install authorized software.
                                </p>
</div>
</div>

<div className="group flex flex-col gap-4 rounded-xl border border-[#326747] bg-[#193324] p-6 hover:border-primary/50 transition-colors cursor-default">
<div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
<span className="material-symbols-outlined">wifi_password</span>
</div>
<div className="flex flex-col gap-2">
<h3 className="text-white text-xl font-bold leading-tight">Unsecured Wi-Fi</h3>
<p className="text-[#92c9a8] text-sm font-normal leading-relaxed">
                                    Public networks can be intercepted. Always use a VPN when working remotely.
                                </p>
</div>
</div>
</div>
</div>
</div>
</section>

<section className="flex flex-col items-center justify-center px-4 py-10 md:px-40 bg-[#162a20]" id="practices">
<div className="w-full max-w-[960px]">
<div className="flex flex-col gap-8 px-4">
<div className="flex flex-col gap-2">
<h2 className="text-primary text-black text-sm font-bold uppercase tracking-wider">Proactive Defense</h2>
<h2 className="text-white text-[32px] font-bold leading-tight tracking-[-0.015em]">Best Cyber Safety Practices</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">

<div className="flex flex-col gap-4">
<h3 className="text-white text-xl font-bold flex items-center gap-2">
<span className="material-symbols-outlined text-primary">check_circle</span>
                                Do These
                            </h3>
<ul className="flex flex-col gap-3">
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#193324] border border-[#326747]/50">
<span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
<span className="text-gray-200 text-sm">Enable Multi-Factor Authentication (MFA) on all accounts.</span>
</li>
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#193324] border border-[#326747]/50">
<span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
<span className="text-gray-200 text-sm">Use strong, unique passwords generated by a password manager.</span>
</li>
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#193324] border border-[#326747]/50">
<span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
<span className="text-gray-200 text-sm">Verify the sender's email address before clicking links or attachments.</span>
</li>
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#193324] border border-[#326747]/50">
<span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
<span className="text-gray-200 text-sm">Keep your operating system and antivirus software up to date.</span>
</li>
</ul>
</div>

<div className="flex flex-col gap-4">
<h3 className="text-white text-xl font-bold flex items-center gap-2">
<span className="material-symbols-outlined text-red-500">cancel</span>
                                Avoid These
                            </h3>
<ul className="flex flex-col gap-3">
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#1e201f] border border-gray-700/50">
<span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span>
<span className="text-gray-300 text-sm">Do not share your passwords or OTPs with anyone, even IT support.</span>
</li>
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#1e201f] border border-gray-700/50">
<span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span>
<span className="text-gray-300 text-sm">Do not plug unknown USB drives into your work computer.</span>
</li>
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#1e201f] border border-gray-700/50">
<span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span>
<span className="text-gray-300 text-sm">Avoid accessing sensitive company data on public Wi-Fi without a VPN.</span>
</li>
<li className="flex items-start gap-3 p-3 rounded-lg bg-[#1e201f] border border-gray-700/50">
<span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span>
<span className="text-gray-300 text-sm">Don't ignore software update notifications.</span>
</li>
</ul>
</div>
</div>
</div>
</div>
</section>

<section className="flex flex-col items-center justify-center px-4 py-16 md:px-40">
<div className="w-full max-w-[960px]">
<div className="rounded-2xl border-2 border-primary bg-gradient-to-r from-[#193324] to-[#102217] p-8 md:p-12 relative overflow-hidden">

<div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
<div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
<div className="flex flex-col gap-4 max-w-lg">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary animate-pulse text-3xl">warning</span>
<h2 className="text-white text-3xl font-bold">Suspect a Breach?</h2>
</div>
<p className="text-gray-300">Time is critical. If you notice suspicious activity or believe you've clicked a malicious link, act immediately.</p>
<div className="flex flex-col gap-2 mt-2">
<div className="flex items-center gap-3">
<div className="size-6 rounded-full bg-primary flex items-center justify-center text-background-dark font-bold text-xs">1</div>
<span className="text-white text-sm font-medium">Disconnect from the network (Wi-Fi/Ethernet)</span>
</div>
<div className="flex items-center gap-3">
<div className="size-6 rounded-full bg-primary flex items-center justify-center text-background-dark font-bold text-xs">2</div>
<span className="text-white text-sm font-medium">Lock your device</span>
</div>
<div className="flex items-center gap-3">
<div className="size-6 rounded-full bg-primary flex items-center justify-center text-background-dark font-bold text-xs">3</div>
<span className="text-white text-sm font-medium">Contact IT Security immediately</span>
</div>
</div>
</div>
<div className="flex flex-col items-center gap-3 w-full md:w-auto">
<button className="w-full md:w-auto flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-primary hover:bg-[#25d36b] text-background-dark text-base font-bold shadow-[0_0_20px_rgba(43,238,121,0.3)] transition-all">
<span className="truncate">Contact IT Security</span>
</button>
<span className="text-xs text-gray-500 uppercase font-medium tracking-wider">Hotline: 0541455731</span>
<span className="text-xs text-gray-500 uppercase font-medium tracking-wider">Email: Okyereemmanuel1920@gmail.com</span>
</div>
</div>
</div>
</div>
</section>

<footer className="border-t border-[#234832] bg-[#0c1a12] py-12 px-4 md:px-40 mt-auto">
<div className="flex justify-center w-full">
<div className="layout-content-container flex flex-col max-w-[960px] flex-1">
<div className="flex flex-col md:flex-row justify-between gap-8">
<div className="flex flex-col gap-4">
<div className="flex items-center gap-2 text-white">
<span className="material-symbols-outlined text-primary">shield_lock</span>
<h2 className="text-lg font-bold">CyberAware</h2>
</div>
<p className="text-gray-400 text-sm max-w-xs">Empowering our team to build a safer digital future. Security is everyone's responsibility.</p>
</div>
<div className="flex gap-16 flex-wrap">
<div className="flex flex-col gap-4">
<h3 className="text-white font-bold text-sm">Company</h3>
<div className="flex flex-col gap-2">
<a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">IT Policy</a>
<a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">Privacy</a>
<a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">Compliance</a>
</div>
</div>
<div className="flex flex-col gap-4">
<h3 className="text-white font-bold text-sm">Resources</h3>
<div className="flex flex-col gap-2">
<a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">Training Portal</a>
<a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">Report Phishing</a>
<a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">Help Center</a>
</div>
</div>
</div>
</div>
<div className="mt-12 pt-8 border-t border-[#234832] flex justify-between items-center">
<p className="text-gray-500 text-xs">© 2023 CyberAware Company. All rights reserved.</p>
<div className="flex gap-4">
<span className="text-gray-500 text-xs">Internal Use Only</span>
</div>
</div>
</div>
</div>
</footer>
</div>
  </div>
}