// netpress "periodic table" homepage -- one entry per project, grouped into
// families the way a real periodic table groups elements by shared
// properties. Each entry links to its real github.com/woodie/<repo>, or to
// github.com/<owner>/<repo> when `repo` is an 'owner/repo' path.
// `lang` is one LANGUAGES name, or an array of them (first one sets the
// tile color; the legend filter matches any of them).

// GitHub's per-language colors (linguist) run invert(1) hue-rotate(180deg) --
// the classic light-to-dark-mode filter trick -- to get variants that read
// well against this page's near-black background. Any result that still
// landed too dark (below ~32% lightness) got lifted to a legible mid-tone.
// source hexes: https://github.com/ozh/github-colors (mirrors linguist's languages.yml)
export interface Language {
  name: string
  color: string
}

export interface Family {
  id: string
  name: string
  color: string
}

export interface Project {
  symbol: string
  name: string
  repo: string
  family: string
  tier: 'highlight' | 'standard' | 'minor'
  lang: string | string[]
  blurb: string
  detail: string
}

export const LANGUAGES: Language[] = [
  { name: 'Go', color: '#22d3ee' },
  { name: 'Kotlin', color: '#8b5de1' },
  { name: 'Java', color: '#bd7f26' },
  { name: 'JS/TS', color: '#ffb700' },
  { name: 'Ruby', color: '#fb7185' },
  { name: 'Rust', color: '#cb7b4d' },
  { name: 'Swift', color: '#ff6e55' }
]

export const FAMILIES: Family[] = [
  { id: 'apps', name: 'Apps', color: '#fbbf24' },
  { id: 'testing', name: 'Testing', color: '#22d3ee' },
  { id: 'libraries', name: 'Libraries', color: '#34d399' },
  { id: 'infra', name: 'Infrastructure', color: '#a78bfa' },
  { id: 'contrib', name: 'Contributions', color: '#fb7185' }
]

export const ELEMENTS: Project[] = [

  // -- Apps -----------------------------------------------------------
  {
    symbol: 'Ns',
    name: 'Next Caltrain Swift',
    repo: 'next-caltrain-swift',
    family: 'apps',
    tier: 'highlight',
    lang: 'Swift',
    blurb: 'Next Caltrain, for iOS.',
    detail:
      'A live countdown to your next Caltrain. It works out which schedule ' +
      'runs today (weekday, weekend or holiday) and always has a train ' +
      'selected. Native Swift, and the baseline the other ports follow.'
  },
  {
    symbol: 'Nk',
    name: 'Next Caltrain Kotlin',
    repo: 'next-caltrain-kotlin',
    family: 'apps',
    tier: 'highlight',
    lang: 'Kotlin',
    blurb: 'Next Caltrain, for Android.',
    detail:
      'The Android port of next-caltrain-swift, in Kotlin, with the same ' +
      'specs word for word.'
  },
  {
    symbol: 'Nr',
    name: 'Next Caltrain React',
    repo: 'next-caltrain-react',
    family: 'apps',
    tier: 'highlight',
    lang: 'JS/TS',
    blurb: 'Next Caltrain, in the browser.',
    detail:
      'The web port, in React and TypeScript, plus a planner ' +
      'that puts a trip in your calendar. It builds its own schedule feed ' +
      'from Caltrain\'s GTFS in GitHub Actions and serves it as a static ' +
      'file, with no server.'
  },
  {
    symbol: 'Np',
    name: 'Next Caltrain PWA',
    repo: 'netpresslabs/next-caltrain-pwa',
    family: 'apps',
    tier: 'standard',
    lang: 'JS/TS',
    blurb: 'Next Caltrain as a PWA, and the home of the schedule feed.',
    detail:
      'Started as the KaiOS feature-phone version; now it turns Caltrain\'s ' +
      'GTFS into the schedule.json feed the iOS and Android apps read. The ' +
      'PWA reads the same feed, and can plan a trip into Google Calendar.'
  },
  {
    symbol: 'Nj',
    name: 'Next Caltrain J2ME',
    repo: 'next-caltrain-j2me',
    family: 'apps',
    tier: 'standard',
    lang: 'Java',
    blurb: 'A Caltrain schedule for J2ME feature phones -- pre-AI, pixel by pixel.',
    detail:
      'Hand-built UI for a J2ME MIDlet, back when "low-level" meant drawing ' +
      'your own layout on a tiny display buffer with no framework and no ' +
      'autocomplete to lean on. Kind of wild to look back on now.'
  },
  {
    symbol: 'Cl',
    name: 'California Lookup',
    repo: 'usegis/lookup',
    family: 'apps',
    tier: 'highlight',
    lang: 'JS/TS',
    blurb: 'Type a California address, see the voter precinct on a map.',
    detail:
      'The web app at lookup.usegis.org, covering all 58 California counties, ' +
      'with Washoe County, Nevada, and Yuma County, Arizona, for testing. ' +
      'The lookup runs in the browser from static files, so the address never ' +
      'leaves the device. Built on Precinct Lookup.'
  },
  {
    symbol: 'Cj',
    name: 'cujo',
    repo: 'netpresslabs/cujo',
    family: 'apps',
    tier: 'highlight',
    lang: 'Rust',
    blurb: 'A command-line client for scan servers.',
    detail:
      'The terminal partner to zouk and huck: cujo lists the scans, and ' +
      'cujo move brings them all to ~/Downloads and clears the server. ' +
      'A real-world check on humane-rust, with specs in rsspec and ' +
      'expect-rust.'
  },
  {
    symbol: 'Hc',
    name: 'Huck',
    repo: 'huck',
    family: 'apps',
    tier: 'highlight',
    lang: 'Kotlin',
    blurb: 'A Windows and macOS desktop client for scan servers.',
    detail:
      'The Kotlin partner to zouk, with a Windows installer and a signed, ' +
      'notarized macOS package. A real-world check on humane-kotlin; its ' +
      'tests drove kwick and use kotidy for their output.'
  },
  {
    symbol: 'Zu',
    name: 'Zouk',
    repo: 'zouk',
    family: 'apps',
    tier: 'highlight',
    lang: 'Swift',
    blurb: 'A macOS desktop client for scan servers.',
    detail:
      'The Swift partner to huck. A signed, notarized installer (brew ' +
      'install --cask zouk), so a non-technical family member can just ' +
      'double-click it. ' +
      'A real-world check on humane-swift, with test output from xctidy.'
  },

  // -- Testing & Dev Tools ---------------------------------------------
  {
    symbol: 'Kw',
    name: 'kwick',
    repo: 'kwick',
    family: 'testing',
    tier: 'highlight',
    lang: 'Kotlin',
    blurb: 'A justBeforeEach hook for Kotlin, alongside spec for Go and penultimate for Vitest.',
    detail:
      "Borrowed from Swift's Quick. Separate what varies (declared via " +
      'ordinary beforeEach in each context) from the action under test ' +
      '(declared once, in the parent). Write tests with easy access to ' +
      'nested context.'
  },
  {
    symbol: 'Pn',
    name: 'penultimate',
    repo: 'penultimate',
    family: 'testing',
    tier: 'highlight',
    lang: 'JS/TS',
    blurb: "A justBeforeEach hook for Vitest, with Vitest's own it.",
    detail:
      'Runs after every beforeEach at every depth, right before the test -- ' +
      "second to last, hence the name. Vitest's stock it stays, so it.each, " +
      'it.skip and it.concurrent keep working. The Vitest sibling of kwick ' +
      'and spec.'
  },
  {
    symbol: 'Sp',
    name: 'spec',
    repo: 'spec',
    family: 'testing',
    tier: 'highlight',
    lang: 'Go',
    blurb: 'Nested describe/context/it for go test, now with JustBeforeEach.',
    detail:
      'A fork of sclevine/spec that adds BeforeEach, AfterEach and ' +
      'JustBeforeEach, the names Ginkgo, RSpec and Kotest already use. ' +
      'Plain subtests on the standard testing package, paired with expect ' +
      'for matchers and gorderly for output.'
  },
  {
    symbol: 'Ex',
    name: 'expect',
    repo: 'expect',
    family: 'testing',
    tier: 'highlight',
    lang: 'Go',
    blurb: 'A generics-based matcher library for Go tests.',
    detail:
      'Type-safe assertion matchers for Go, built on generics rather than ' +
      'reflection or interface{} -- the same instinct behind the rest of ' +
      'this family: tests should read like plain sentences.'
  },
  {
    symbol: 'Eu',
    name: 'expect-rust',
    repo: 'netpresslabs/expect-rust',
    family: 'testing',
    tier: 'highlight',
    lang: 'Rust',
    blurb: 'Gomega-style matchers for Rust tests, on crates.io.',
    detail:
      'Assertions like expect(&size).to(equal("1 MB")), with failure ' +
      'messages that read as a sentence and point at the line in your test. ' +
      'No dependencies, works with plain #[test] functions, and a Matcher ' +
      'trait for your own.'
  },
  {
    symbol: 'Kt',
    name: 'kotidy',
    repo: 'kotidy',
    family: 'testing',
    tier: 'highlight',
    lang: 'Kotlin',
    blurb: 'RSpec-style test output for Kotlin, via a real Gradle plugin.',
    detail:
      "Hooks Gradle's own TestListener API directly and renders a dense, " +
      'deduped describe/context/it tree -- four switchable styles ' +
      '(classic/fd/fs/fv). Published to the Gradle Plugin Portal.'
  },
  {
    symbol: 'Xt',
    name: 'xctidy',
    repo: 'xctidy',
    family: 'testing',
    tier: 'highlight',
    lang: 'Swift',
    blurb: 'RSpec-style test output for Swift, via xcodebuild or swift test.',
    detail:
      'Reformats raw xcodebuild test output into a nested, describe/context/it ' +
      "tree -- four switchable styles (classic/fd/fs/fv), matching kotidy's " +
      "and gorderly's exact flag surface."
  },
  {
    symbol: 'Gt',
    name: 'gorderly',
    repo: 'gorderly',
    family: 'testing',
    tier: 'highlight',
    lang: 'Go',
    blurb: 'RSpec-style output for go test, no external framework required.',
    detail:
      "Turns plain go test -v's own console output into a nested " +
      'describe/context/it tree -- four switchable styles (classic/fd/fs/fv).'
  },
  {
    symbol: 'Rt',
    name: 'rutidy',
    repo: 'rutidy',
    family: 'testing',
    tier: 'highlight',
    lang: 'Ruby',
    blurb: 'RSpec-style output for RSpec itself, via a real formatter.',
    detail:
      "Hooks RSpec's own example_group notifications to build a real " +
      'describe/context/it tree -- four switchable styles (classic/fd/fs/fv), ' +
      'same architecture as gorderly and kotidy.'
  },

  // -- Libraries -----------------------------------------------------------
  {
    symbol: 'Hb',
    name: 'humane-ruby',
    repo: 'humane-ruby',
    family: 'libraries',
    tier: 'highlight',
    lang: 'Ruby',
    blurb: 'Finder-style file sizes and Rails-style relative dates, as a Ruby gem.',
    detail:
      'The same ActionView wording Rails apps already use, without pulling ' +
      'in all of Rails, plus file sizes that match Finder. Used by ' +
      'scandalous, with test output from rutidy.'
  },
  {
    symbol: 'Hg',
    name: 'humane-go',
    repo: 'humane',
    family: 'libraries',
    tier: 'highlight',
    lang: 'Go',
    blurb: 'Finder-style file sizes and Rails-style relative dates, in Go.',
    detail:
      'Ports ByteCountFormatter\'s rules, checked against real Finder output, ' +
      'plus ActionView\'s relative-date wording, past or future. Used by ' +
      'lambada, with tests written in expect.'
  },
  {
    symbol: 'Hs',
    name: 'humane-swift',
    repo: 'humane-swift',
    family: 'libraries',
    tier: 'highlight',
    lang: 'Swift',
    blurb: 'File sizes and relative dates the way macOS shows them, in Swift.',
    detail:
      'Sizes come straight from Apple\'s ByteCountFormatter, so they match ' +
      'Finder exactly ("4.1 MB"). Relative dates use Rails ActionView\'s ' +
      'wording ("about 3 hours ago") and handle the future too ("in 3 ' +
      'minutes"). The reference for the Go, Ruby, Kotlin, TypeScript and ' +
      'Rust versions; used by zouk.'
  },
  {
    symbol: 'Hk',
    name: 'humane-kotlin',
    repo: 'humane-kotlin',
    family: 'libraries',
    tier: 'highlight',
    lang: 'Kotlin',
    blurb: 'Finder-style file sizes and Rails-style relative dates, in Kotlin.',
    detail:
      'Same rules as the Swift original, with no platform formatter to lean ' +
      'on. Published on Maven Central; used by huck, and the proving ground ' +
      'for kwick and kotidy.'
  },
  {
    symbol: 'Ht',
    name: 'humane-ts',
    repo: 'humane-ts',
    family: 'libraries',
    tier: 'highlight',
    lang: 'JS/TS',
    blurb: 'Finder-style file sizes and Rails-style relative dates, in TypeScript.',
    detail:
      'The same rules again, for the browser, with no dependencies. Written ' +
      'for lambada\'s scan page, which formats every size and age with it; ' +
      'tested with Vitest\'s nested tree output.'
  },
  {
    symbol: 'Hu',
    name: 'humane-rust',
    repo: 'netpresslabs/humane-rust',
    family: 'libraries',
    tier: 'highlight',
    lang: 'Rust',
    blurb: 'Finder-style file sizes and Rails-style relative dates, in Rust.',
    detail:
      'The same rules again, on the standard library\'s SystemTime, with no ' +
      'dependencies. Published on crates.io, with specs written in ' +
      'expect-rust and run by rsspec\'s nested describe/context/it output.'
  },
  {
    symbol: 'Pl',
    name: 'Precinct Lookup',
    repo: 'usegis/precinct-lookup',
    family: 'libraries',
    tier: 'highlight',
    lang: 'JS/TS',
    blurb: 'A street address to a voter precinct, as an npm package reading open data.',
    detail:
      'Compact street ranges and precinct outlines, built from public data for ' +
      'all 58 California counties. The precinct-lookup package reads them right ' +
      'in the browser, from any static host, with no API or database. The ' +
      'library behind California Lookup.'
  },
  {
    symbol: 'St',
    name: 'Street Convert',
    repo: 'usegis/convert',
    family: 'libraries',
    tier: 'highlight',
    lang: 'JS/TS',
    blurb: 'A huge street extract to a file small enough to email, in the browser or with npx.',
    detail:
      'Turns an SGMJ001 street extract, which lists every address in a county ' +
      'with its precinct, into short street ranges: 60 MB down to under 1 MB. ' +
      'It runs at usegis.org/convert, where the file never leaves the ' +
      'computer, or as the npm command sgmj001-to-dims. Tested with penultimate.'
  },

  // -- Infrastructure ---------------------------------------------
  {
    symbol: 'Sc',
    name: 'scandalous',
    repo: 'scandalous',
    family: 'infra',
    tier: 'highlight',
    lang: 'Ruby',
    blurb: 'A scan server for old scanners, in Ruby.',
    detail:
      'Hand-crafted in Ruby to do a simple task, and now where web ideas ' +
      'get tried first before moving to its partner, lambada. A ' +
      'real-world check on humane-ruby, with test output from rutidy.'
  },
  {
    symbol: 'La',
    name: 'lambada',
    repo: 'lambada',
    family: 'infra',
    tier: 'highlight',
    lang: ['Go', 'JS/TS'],
    blurb: 'A scan server for old scanners, in Go.',
    detail:
      'Embraces web dev standards from Ruby, by way of its partner ' +
      'scandalous. A real-world check on humane-go, with tests written ' +
      'in expect.'
  },
  {
    symbol: 'Nr',
    name: 'nanoserver-ruby',
    repo: 'nanoserver-ruby',
    family: 'infra',
    tier: 'standard',
    lang: 'Ruby',
    blurb: 'Ruby, packaged on the much smaller Nano Server base image.',
    detail: "Ruby in a Windows container, on Microsoft's slimmer Nano Server base image."
  },
  {
    symbol: 'Db',
    name: 'dubious',
    repo: 'dubious',
    family: 'infra',
    tier: 'highlight',
    lang: 'Java',
    blurb: 'A starter framework for building Mirah apps on Google App Engine.',
    detail:
      'Rails-familiar conventions for building apps in Mirah, which ' +
      'compiles ahead-of-time with no runtime dependencies -- Mirah apps ' +
      'skip the JRuby-style initialization cost entirely.'
  },

  // -- Contributions -----------------------------------------------------
  {
    symbol: 'Tk',
    name: 'tenkit',
    repo: 'tenkit',
    family: 'contrib',
    tier: 'standard',
    lang: 'Ruby',
    blurb: "A wrapper for Apple's WeatherKit API in Ruby.",
    detail:
      'Ongoing work through Netpress -- recent enhancements to a Ruby ' +
      "wrapper around Apple's WeatherKit API."
  },
  {
    symbol: 'Cv',
    name: 'common-cartridge-viewer',
    repo: 'common-cartridge-viewer',
    family: 'contrib',
    tier: 'standard',
    lang: 'JS/TS',
    blurb: "Contributed to Instructure's Common Cartridge viewer.",
    detail:
      'A React app for viewing Common Cartridge course exports in the ' +
      'browser -- contributed to while building course-export tooling at ' +
      'the Chan Zuckerberg Initiative.'
  },
  {
    symbol: 'Gw',
    name: 'gollum-wiki-oauth',
    repo: 'gollum-wiki-oauth',
    family: 'contrib',
    tier: 'standard',
    lang: 'Ruby',
    blurb: 'Gollum wiki, fronted by Nginx and OAuth.',
    detail:
      'Packages the Gollum git-backed wiki with an Nginx front end and ' +
      "OAuth login, so it's not sitting open on the internet."
  },
  {
    symbol: 'Gb',
    name: 'geminabox-ldap',
    repo: 'geminabox-ldap',
    family: 'contrib',
    tier: 'standard',
    lang: 'Ruby',
    blurb: 'A private gem server with LDAP/AD authentication, in a container.',
    detail:
      'Geminabox ("a gem in a box") wrapped in a Docker image that adds ' +
      'LDAP/Active Directory auth for uploads -- built for real at a job ' +
      '(ShoreTel), published for anyone else who needs the same thing.'
  }
]
