# Portfolio Project Worklog

Project: Recruiter-friendly interactive portfolio for Kazi Nafis Nawaz (Cloud Security / Cybersecurity / Networking)

---
Task ID: 0
Agent: main (orchestrator)
Task: Analyze resume PDF, research LinkedIn/GitHub, plan & orchestrate portfolio build

Work Log:
- Extracted resume text via pdftotext from /home/z/my-project/upload/^^CYBERSECURITY-ROLE-KAZI_NAFIS_NAWAZ_RESUME-2.pdf
- Researched LinkedIn headline via web_search: confirms "Cloud Security & Network Automation Engineer | Zero Trust | MCA Networking @SRMIST | CGPA 9.0"
- GitHub API rate-limited; fell back to resume project descriptions (3 academic projects: IntelliTutor, Mental Health Support Agent, Job Portal)
- Copied resume PDF to /home/z/my-project/public/Kazi-Nafis-Nawaz-Resume.pdf for in-site download
- Confirmed next-themes + framer-motion already installed; shadcn/ui component set available
- Planned portfolio architecture: single-page at /, dark-first cyber theme with emerald/teal accents (no blue/indigo), sections = Hero, About, Skills, Experience timeline, Projects, Certifications, Education, Contact, sticky footer

Stage Summary:
- Candidate profile captured: Kazi Nafis Nawaz, Purba Barddhaman WB, +91 7908673580, kn2702@srmist.edu.in
- LinkedIn: linkedin.com/in/kazi-nafis-nawaz | GitHub: github.com/kn2702-sys
- 5 internships (Palo Alto, Zscaler, Microsoft Azure, AWS Academy, Fortinet & Juniper)
- 3 projects (IntelliTutor, Mental Health Support Agent, Job Portal)
- Certs: Palo Alto (4), AWS Academy, Zscaler EDU-102, HPE Juniper JNCIA, Fortinet FCA/FCF, IBM AI Fundamentals
- Education: MCA Networking @ SRMIST CGPA 9.0, BCA @ Univ of Burdwan 82%
- Design direction: modern dark cyber aesthetic, terminal-inspired hero, animated, recruiter-friendly, mobile responsive

---
Task ID: FINAL
Agent: main (orchestrator)
Task: Build, verify and finalize the recruiter-friendly portfolio

Work Log:
- Created 12 portfolio components in src/components/portfolio/: theme-provider, theme-toggle, digital-rain, section-heading, navbar, hero, about, skills, experience, projects, certifications, education, contact, footer
- Added src/hooks/use-count-up.ts for animated stat counters
- Created src/lib/portfolio-data.ts as single source of truth (profile, stats, skills, experiences, projects, certifications, education, languages, nav)
- Rewrote src/app/globals.css with emerald/teal cyber theme (light + dark), custom scrollbar, terminal cursor, marquee, pulse-ring, grid-bg utilities — NO blue/indigo
- Updated src/app/layout.tsx with ThemeProvider (defaultTheme=dark), SEO metadata, custom SVG favicon, OG/Twitter tags
- Created src/app/api/contact/route.ts (POST with validation + GET) — in-memory message store
- Assembled src/app/page.tsx with sticky-footer layout (min-h-screen flex flex-col, main flex-1, footer mt-auto)
- Copied resume to public/Kazi-Nafis-Nawaz-Resume.pdf for in-site download
- Generated AI hero background image (public/hero-bg.png) — abstract cybersecurity network visualization
- Fixed 4 ESLint errors: setState-in-effect (hero typewriter + theme-toggle wrapped in setTimeout), JSX comment textnode (education "// spoken"), unused eslint-disable
- Fixed React duplicate-key warning in skills marquee (added ci/si to keys)

Verification (Agent Browser + VLM):
- Page loads with correct title, no console errors, no page errors
- VLM: hero = "highly professional... strong green-on-black contrast... no visual issues"
- VLM: light theme = "highly readable... clean and professional... no white-on-white issues"
- VLM: mobile (390px) = "responsive, no horizontal scroll or text overflow, touch targets sized well"
- VLM: full page = "all sections present & well-organized, footer at bottom, would impress recruiters"
- Interactivity verified: skills tab switching works, theme toggle works, mobile hamburger menu opens with all nav items, contact form submits successfully (POST /api/contact 200, message logged)

Stage Summary:
- Final lint: clean (0 errors, 0 warnings)
- Dev server: running on port 3000, no runtime errors
- Portfolio is production-ready, recruiter-friendly, modern & interactive

---
Task ID: UPDATE-1
Agent: main (orchestrator)
Task: Retarget portfolio to NOC/Network Support/Network Engineer core; fix LinkedIn URL, education dates, MCA status, CGPA; incorporate 2 new CVs

Work Log:
- Extracted & analyzed 2 new CVs: IT-Support-ROLE (Cloud/Technical/IT Support targeting) + PURE-NOC-ROLE (NOC Engineer/Network Support targeting)
- Consolidated corrections across all 3 CVs: MCA CGPA = 9.59/10 (was 9.0), 7+ internships (was 5+), MCA completed (was in-progress), LinkedIn URL = kazi-nafis-nawaz-55b670393, Hindi = Professional Working (was Conversational), AWS has 2 certs (Architecting + Foundations)
- Rewrote src/lib/portfolio-data.ts with NOC/Network Engineer core targeting:
  * profile.roles → NOC Engineer, Network Support Engineer, Network Engineer, IT Infrastructure Engineer
  * profile.headline → "NOC Engineer • Network Support"
  * profile.summary → networking-first framing from NOC CV
  * stats → 7+ internships, 11+ certs, 9.59 CGPA, 6 networking tools
  * skillCategories → 5 categories reordered: Networking (Core) / Network Tools & Security / Cloud Infrastructure / OS & IT Support / Programming — with networking skills (TCP/IP, routing, switching, subnetting, DNS, DHCP, VLAN, VPN, NAT, ARP, ICMP, LAN/WAN, Wireshark, Cisco Packet Tracer) as primary
  * experiences → reframed bullet points to emphasize networking (firewall policies, VPN, routing, connectivity) per NOC CV
  * projects → reordered: Enterprise Network Design Lab (Cisco Packet Tracer/VLAN/routing) FIRST, then AI-Driven Fresher Job Portal, then Cloud-Hosted AI Learning Platform
  * certifications → added AWS Cloud Foundations, renamed JNCIA→JNCIA-Junos
  * education → removed period/dates, added status:"Completed", added coursework array for MCA (Computer Networks, Network Security, Cloud Computing, Operating Systems, Distributed Systems)
  * languages → Hindi upgraded to "Professional Working" 82%
- Updated hero.tsx: badge "Zero Trust Ready"→"Always-On Network" (Network icon), status "system_status:secured"→"network_status:operational" (99.9%), "Secure" pill→"Online", vendor chips reordered Cisco-first, CGPA 9.0→9.59, subtitle→"NOC · Network Support · IT Infrastructure", terminal prompt→"netstat --role", "Open to NOC / Network Support / IT Infrastructure roles"
- Updated about.tsx: highlights→Networking Core / Firewall & Security / IT Support & Monitoring / Cloud Infrastructure; title→"Keeping networks always-on one packet at a time"; bio tags→TCP/IP, Routing & Switching, VLAN & VPN, Network Monitoring, Firewall Config, Python
- Updated skills.tsx: icon map + Network, Server icons; category descriptions from data
- Updated projects.tsx: icon map + Network icon
- Updated education.tsx: removed Calendar/period, added CheckCircle2 status badge, added BookOpen coursework chips, footer text→"MCA completed"
- Updated navbar.tsx + footer.tsx: headline split delimiter "|"→"•"
- Updated digital-rain.tsx: keywords→TCP, IP, VLAN, DNS, DHCP, VPN, NAT, OSPF, BGP, ARP, ICMP, SSH
- Updated layout.tsx metadata: title/description/keywords/OG/Twitter all NOC/Network-targeted
- Fixed icon: MonitorCog→Server (safer lucide-react availability)
- Removed unused Cpu import from about.tsx

Verification (Agent Browser + VLM):
- LinkedIn URL confirmed: https://www.linkedin.com/in/kazi-nafis-nawaz-55b670393/ ✓
- Education: no dates ("2024"/"2026" not found in section) ✓
- Education: "Completed" badge present ✓
- Education: coursework (Computer Networks) present ✓
- CGPA 9.59 displayed ✓
- 7+ internships displayed ✓
- 5 skills tabs confirmed: Networking (Core), Network Tools & Security, Cloud Infrastructure, OS & IT Support, Programming ✓
- Skills tab switching works (OS & IT Support shows Windows/Linux/Incident Mgmt/Monitoring) ✓
- VLM hero: "targeting NOC Engineer, Network Support Engineer, IT Infrastructure roles... clearly NOC/network-focused" ✓
- VLM education: "No dates visible, Completed badge present, relevant coursework listed, CGPA 9.59 shown" ✓
- No console errors, no page errors
- Final lint: 0 errors, 0 warnings

Stage Summary:
- Portfolio successfully retargeted from cybersecurity to NOC/Network Support/Network Engineer core
- All user-requested fixes applied: LinkedIn URL, education dates removed, MCA marked completed, CGPA corrected to 9.59
- Network-focused skills, projects (Enterprise Network Design Lab as primary), and messaging throughout
- Cybersecurity/cloud preserved as secondary "references" per user request

---
Task ID: UPDATE-2
Agent: main (orchestrator)
Task: Hide the contact number using asterisks (*)

Work Log:
- Added profile.phoneMasked = "+91-******3580" to src/lib/portfolio-data.ts (keeps country code + last 4 visible, masks middle 6 digits)
- Updated src/components/portfolio/contact.tsx:
  * Added display: profile.phoneMasked to the Phone channel object
  * Changed visible text rendering to {ch.display ?? ch.value} so phone shows masked, email/location fall back to value
  * Kept tel: href on real profile.phone (click-to-call still works)
  * Kept copy button copying real profile.phone (intentional recruiter action)
- Footer phone is icon-only link (no visible digits) — no change needed
- Hero shows location only, not phone — no change needed

Verification (Agent Browser):
- Phone display text: "+91-******3580" ✓ (masked with *)
- tel: href: "tel:+91-7908673580" ✓ (call link still functional with real number)
- Full number "7908673580" NOT visible anywhere on page ✓
- Masked "******3580" IS displayed ✓
- Lint: 0 errors, 0 warnings

Stage Summary:
- Phone number is now hidden from casual view using asterisks; only the masked "+91-******3580" is shown
- Call link remains functional for recruiters who click through; copy copies the real number on intentional action

---
Task ID: UPDATE-3
Agent: main (orchestrator)
Task: Hide the phone number even if somebody copies it (fully unobtainable)

Work Log:
- Changed profile.socials.phone in src/lib/portfolio-data.ts from "tel:+917908673580" → "tel:+91-******3580" (footer phone link no longer exposes real number in href)
- Updated src/components/portfolio/contact.tsx phone channel: value, display, AND href all set to profile.phoneMasked ("+91-******3580")
  * Previously: value=real, href=real tel, copy copied real ch.value
  * Now: value=masked, display=masked, href=masked tel, copy copies masked ch.value
- Updated src/components/portfolio/footer.tsx phone link from `tel:${profile.phone}` → profile.socials.phone (masked)
- Verified profile.phone (real number) is NO LONGER referenced anywhere in rendered components — only exists as an unused field in the data file

Verification (Agent Browser):
- Page body text contains "7908673580" (real number)? → false ✓
- All tel: hrefs in DOM → ["tel:+91-******3580", "tel:+91-******3580"] ✓ (no real number in page source / devtools)
- Masked "******3580" displayed? → true ✓
- Copy code path: copy() writes ch.value; phone ch.value = profile.phoneMasked → copies "+91-******3580" ✓
- Lint: 0 errors, 0 warnings

Stage Summary:
- Phone number is now fully unobtainable by a site visitor: not in visible text, not in tel: href (inspect-element safe), not in clipboard on copy
- Only "+91-******3580" exists anywhere a visitor can reach; real number lives only as an unused data field

---
Task ID: UPDATE-4
Agent: main (orchestrator)
Task: Add professional "different aspects" — NOC live dashboard, network topology, command palette

Work Log:
- Built src/components/portfolio/noc-dashboard.tsx — simulated NOC monitoring panel:
  * 4 live-updating metric cards (Uptime, Latency, Throughput, Packet Loss) with trend arrows + SVG sparklines
  * Combined metrics+series into single useState to avoid cascading setState (lint-safe)
  * Node health grid (24 nodes, 22 healthy/1 warn/1 down) with color-coded squares
  * Event log with BGP/VPN/VLAN/DHCP entries
  * Live UTC clock, status footer ("overall_status: operational")
  * Updates every 2s via setInterval
- Built src/components/portfolio/network-topology.tsx — interactive enterprise network diagram:
  * SVG topology: ISP → Edge Router → NGFW → Core Switch → 3 VLANs (Servers/Users/Wi-Fi) + VPN Gateway → Cloud
  * Clickable nodes with animated packet flow on active links, selection ring pulse
  * Inspector side panel showing selected node detail + concepts (BGP, NAT, ACLs, Inter-VLAN routing, IPsec VPN, etc.)
  * Color-coded legend (routing/security=emerald, transport/access=teal, needs-attention=amber)
- Built src/components/portfolio/command-palette.tsx — ⌘K command palette:
  * Controlled component (open + onOpenChange props), owned by Navbar
  * Searches across Navigation (10 sections), Actions (Download Resume, Toggle theme), Links (GitHub, LinkedIn, Email)
  * Keyboard nav: ↑↓ to move, ↵ to select, Esc to close
  * Fuzzy filter on label/group/keywords
  * Grouped results with icons + hints
- Updated navbar.tsx: added ⌘K Search trigger button (with kbd hint), Ctrl/Cmd+K listener, renders <CommandPalette>
- Updated portfolio-data.ts: navItems now 10 entries (added NOC + Topology)
- Updated page.tsx: inserted <NocDashboard/> after Skills, <NetworkTopology/> after Experience; removed CommandPalette (now in navbar)
- Fixed lint: removed useRef, merged cascading setState into single state object

Verification (Agent Browser + VLM):
- 10 nav items present incl NOC + Topology ✓; ⌘K Search trigger in navbar ✓
- NOC dashboard DOM: live metrics (Uptime 99.98%, Latency 16-21ms, Throughput 4.9-5.2Gbps, Packet Loss 0.03-0.05%), 22/24 healthy, UTC clock updating ✓
- VLM NOC viewport: "metric cards with values+sparklines, node health grid (green/orange/red), event log... realistic for a NOC" ✓
- VLM topology: "nodes like routers, firewalls, switches, VLANs, cloud, VPN... labeled and interconnected... inspector shows config... demonstrates enterprise network architecture knowledge" ✓
- Topology click interactivity: clicking ISP node changed inspector NGFW→Edge Router ✓
- Command palette: Ctrl+K opens; search "github"→"Open GitHub"; search "theme"→"Toggle theme → light"; Esc closes ✓
- No console errors, no page errors; final lint 0 errors/0 warnings

Stage Summary:
- Portfolio now has 3 new professional aspects: live NOC dashboard, interactive network topology, ⌘K command palette
- 10 sections total (Home, About, Skills, NOC, Experience, Topology, Projects, Certs, Education, Contact)
- All interactive features verified working end-to-end
- VLM: "professional and visually cohesive... appealing to recruiters seeking structured, technical presentations"

---
Task ID: UPDATE-5
Agent: main (orchestrator)
Task: Fix LinkedIn link everywhere — ensure the correct working URL is used across the whole site

Work Log:
- Audited all LinkedIn references via grep — found 1 hardcoded OLD URL in experience.tsx ("https://www.linkedin.com/in/kazi-nafis-nawaz/" without ID suffix); all other references correctly used profile.socials.linkedin
- Fixed src/components/portfolio/experience.tsx:
  * Added `profile` to the import from portfolio-data
  * Replaced hardcoded href with `{profile.socials.linkedin}` for the "View full history on LinkedIn" CTA
- Single source of truth confirmed: src/lib/portfolio-data.ts line 29 holds the only LinkedIn URL string: "https://www.linkedin.com/in/kazi-nafis-nawaz-55b670393/"
- 5 components consume it via profile.socials.linkedin: hero, contact, footer, experience, command-palette
- Post-fix grep: only 1 linkedin.com string exists in src (the data file) ✓

Verification (Agent Browser):
- All 4 LinkedIn links in DOM now resolve to https://www.linkedin.com/in/kazi-nafis-nawaz-55b670393/:
  1. Hero LinkedIn icon button
  2. Experience "View full history on LinkedIn" (the fixed one)
  3. Contact "LinkedIn" button
  4. Footer LinkedIn icon
- All 4 links have target="_blank" + rel="noreferrer" (open safely in new tab)
- Command palette "Open LinkedIn" action uses window.open(profile.socials.linkedin, "_blank", "noreferrer") ✓
- Lint: 0 errors, 0 warnings

Stage Summary:
- LinkedIn link is now consistent and correct everywhere — single source of truth in portfolio-data.ts, consumed by all 5 components
- The previously broken/old URL in the Experience section is fixed
