import FllKickoffSection from "@/components/FllKickoffSection";
import KickoffGallery from "@/components/KickoffGallery";
import Link from "next/link";
import Image from "next/image";
import AutoScrollButton from "@/components/AutoScrollButton";
import SeasonNav from "@/components/SeasonNav";
import TeamPortraits from "@/components/TeamPortraits";
import RobotExperience from "@/components/RobotExperience";
import { bioglowTeam } from "@/lib/bioglow-team";
import { coreValues } from "@/lib/core-values";
import missionBoard from "../../public/images/bioglow-mission-runs.webp";
import styles from "./page.module.css";

const featuredSections = [
  { id: "robot", title: "Robot" },
  { id: "innovation", title: "Innovation" },
  { id: "core-values", title: "Core Values" },
];

const sections = [
  ...featuredSections,
  { id: "our-mission", title: "#FIRSTLikeAGirl" },
  { id: "fll-kickoff", title: "FLL Kickoff" },
  { id: "consult", title: "Consult" },
  { id: "media", title: "Media" },
];

const robotStats = [
  { label: "Our Max Points", value: 440 },
  { label: "Missions", value: 14 },
  { label: "Home Areas", value: 2 },
  { label: "Attachments", value: 5 },
];

const robotRuns = [
  { run: 1, missions: [1, 2, 3], alt: "Robot with two raised green paddles and a long arm extending across the table." },
  { run: 2, missions: [8, 9], alt: "Robot with a tall yellow attachment and a vertical gear rack." },
  { run: 3, missions: [4, 5, 6], alt: "Robot with an overhead arm and a row of gray tines across the front." },
  { run: 4, missions: [11, 7, 13, 12], alt: "Robot with an upright black and yellow arm and two black front paddles." },
  { run: 5, missions: [15], alt: "Robot with a wide black attachment angled down from its front." },
];

const innovationIterations = [
  { number: 1, name: "Aerosol Spray Mechanism", alt: "Two annotated line drawings of the hive and spray mechanism." },
  { number: 2, name: "Chemical Releasing Pouch", alt: "A silver pouch fitted into a slot between two hive boxes." },
  { number: 3, name: "Heating Pad", alt: "A glowing heating pad beneath the hive." },
  { number: 4, name: "Side Heating System Position With Slit Heat Entry", alt: "A rectangular prototype frame wrapped in silver tape, with a cardboard housing on its right side." },
  { number: 5, name: "Entrance Reducer", alt: "A white entrance reducer with a clear cover mounted on wood." },
  { number: 6, name: "Smaller Perimeter and Back Heating System Positioning", alt: "A black hive frame with a round inlet on the rear panel." },
  { number: 7, name: "Dot Diffuser", alt: "Rows of small holes across a black diffuser panel." },
];

const mediaChannels = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/connectech27757/",
    action: "Follow @connectech27757",
    photo: "/images/kickoff-2026/workshop-82.webp",
    alt: "Workshop participants holding #FIRSTLikeAGirl signs with ConnecTech",
    gallery: "#kickoff-gallery-title",
    caption: "The #FIRSTLikeAGirl workshop at Bayview Glen",
    iconPath: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ConnecTech27757",
    action: "Visit our YouTube channel",
    photo: "/images/fll-kickoff/kickoff-19.webp",
    alt: "Students gathered around a LEGO mission table during a robot demonstration",
    gallery: "#fll-kickoff",
    caption: "Robot demonstrations at the September FLL kickoff",
    iconPath: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export default function Home() {
  return (
    <main className={styles.page} id="bioglow">
      <a className={styles.skip} href="#hero-title">
        Skip to content
      </a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="ConnecTech home">
          <Image
            className={styles.brandLogo}
            src="/images/brand/connectech-official.png"
            width={58}
            height={58}
            alt=""
            priority
            sizes="(max-width: 700px) 62px, 82px"
          />
          <span>
            ConnecTech
            <small>27757 / BAYVIEW GLEN</small>
          </span>
        </Link>
        <SeasonNav active="bioglow" />
        <a href="#consult" className={styles.headerCta}>
          Build with us <span aria-hidden="true">↗</span>
        </a>
      </header>

      <nav aria-label="BIOGLOW sections" className={styles.sectionNav}>
        {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>

      <section className={styles.hero} aria-labelledby="hero-title">
        <p className={styles.season}>BIOGLOW · 2026–27 season</p>
        <h1 id="hero-title" tabIndex={-1}>Meet ConnecTech</h1>
        <TeamPortraits />
        <p className={styles.intro}>
          We’re ConnecTech #27757, a FIRST LEGO League team from Bayview Glen School in Toronto.
          This season we’re exploring biodiversity through robotics and innovation.
        </p>
        <nav aria-label="Season highlights" className={styles.quickLinks}>
          {featuredSections.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>
              {title} <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
      </section>

      <section id="robot" className={styles.section} aria-labelledby="robot-title">
        <h2 id="robot-title">Our Robot</h2>
        <div className={styles.viewer}>
          <RobotExperience inline label="ConnecTech robot model" />
        </div>
        <dl className="my-8 grid grid-cols-2 gap-3 md:my-12 md:grid-cols-4 md:gap-6">
          {robotStats.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse items-center gap-1 rounded-xl border-2 border-yellow-200 bg-white px-3 py-5 shadow-md">
              <dt className="font-medium text-gray-600">{label}</dt>
              <dd className="text-4xl font-bold text-yellow-700">{value}</dd>
            </div>
          ))}
        </dl>
        <figure className="mx-auto max-w-4xl">
          <Image
            src="/images/bioglow-robot-practice.webp"
            width={2048}
            height={1536}
            sizes="(min-width: 980px) 896px, 92vw"
            alt="ConnecTech teammates gathered around the BIOGLOW mission table during robot practice."
            className="h-auto w-full rounded-2xl shadow-lg"
          />
        </figure>
        <h3 id="mission-run-strategy" className="mb-5 mt-12 text-2xl font-bold">Mission Run Strategy</h3>
        <figure className="mx-auto max-w-5xl">
          <a href={missionBoard.src} className="block rounded-2xl" aria-label="Open the full-size BIOGLOW mission run map">
            <Image
              src={missionBoard}
              sizes="(min-width: 1120px) 1024px, 92vw"
              alt="BIOGLOW field map with five color-coded runs and arrows tracing the routes between missions and the two home areas."
              className="h-auto w-full rounded-2xl shadow-lg"
            />
          </a>
        </figure>
        <h3 id="robot-attachments" className="mb-5 mt-12 scroll-mt-6 text-2xl font-bold">Our Attachments</h3>
        <ol className="grid grid-cols-4 gap-4 sm:grid-cols-6">
          {robotRuns.map(({ run, missions, alt }) => (
            <li key={run} className="col-span-2 nth-3:col-start-2 sm:nth-3:col-start-auto sm:nth-4:col-start-2 rounded-xl border-2 border-yellow-200 bg-white p-3 text-center shadow-md">
              <a
                href={`/images/bioglow-run-${run}.webp`}
                aria-label={`Open the full-size Run ${run} attachment photo`}
                className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-stone-50"
              >
                <Image
                  src={`/images/bioglow-run-${run}.webp`}
                  alt={alt}
                  fill
                  sizes="(min-width: 640px) 30vw, 44vw"
                  className="object-contain"
                />
              </a>
              <h4 className="mt-3 font-bold">Run {run}</h4>
              <span className="text-sm text-gray-600">
                {missions.length === 1 ? "Mission" : "Missions"} {missions.join(", ")}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="innovation" className={styles.section} aria-labelledby="innovation-title">
        <h2 id="innovation-title">BIOGLOW Innovation Project</h2>
        <div className="my-10 grid items-center gap-6 text-left lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="mb-3 text-3xl font-bold">The Problem</h3>
            <p className="text-lg leading-relaxed text-gray-700">
              How can you check a colony for mites without sacrificing the bees you want to protect?
              Varroa mites attach to honey bees, and an infestation can wipe out a colony.
              Beekeepers we interviewed described a common test that washes a sample of about
              300 bees in windshield washer fluid to count the mites. Those bees do not survive the test.
              Choosing a treatment is tricky, too, because mites can develop resistance to some treatments.
              We knew ConnecTech had to find a better way!
            </p>
          </div>
          <figure>
            <Image
              src="/images/varroa-mites.jpg"
              alt="Two reddish-brown, oval Varroa mites with short legs, magnified against a dark blue background."
              width={640}
              height={403}
              sizes="(min-width: 1024px) 536px, 92vw"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-2 text-sm text-gray-600">
              Varroa mites under magnification. Photo by{" "}
              <a href="https://www.ars.usda.gov/oc/images/photos/apr10/k5111-7/" className="underline underline-offset-2">
                Scott Bauer, USDA Agricultural Research Service
              </a>.
            </figcaption>
          </figure>
        </div>
        <div id="varroaguard-solution" className="grid items-center gap-8 rounded-2xl border border-yellow-200 bg-white p-5 text-left sm:p-8 lg:grid-cols-2 lg:gap-12">
          <figure>
            <Image
              src="/images/varroaguard-prototype-camera.webp"
              alt="A camera mounted above the hive entrance connects by a ribbon cable to the Raspberry Pi behind a clear panel."
              width={1500}
              height={846}
              sizes="(min-width: 1024px) 500px, 90vw"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-2 text-sm text-gray-600">The entrance camera and Raspberry Pi on our VarroaGuard prototype.</figcaption>
          </figure>
          <div>
            <h3 className="mb-3 text-3xl font-bold">Our Solution</h3>
            <p className="text-lg leading-relaxed text-gray-700">
              We built VarroaGuard, a prototype that pairs a camera at the hive entrance with a
              warm-air treatment system.
            </p>
            <ol aria-label="How VarroaGuard works" className="mt-5 list-decimal space-y-3 pl-6 marker:font-bold marker:text-yellow-800">
              <li><strong>Detect</strong><p>The Raspberry Pi checks images of passing bees for mites.</p></li>
              <li><strong>Decide</strong><p>A planned alert would help the beekeeper decide when to treat.</p></li>
              <li><strong>Deliver</strong><p>Warm air flows through the hive while two probes track temperature.</p></li>
            </ol>
            <a href="https://varroaguard-design.vercel.app/how-it-works/" className="mt-5 inline-block font-semibold underline underline-offset-4">
              Explore how VarroaGuard works
            </a>
          </div>
        </div>
        <section id="varroaguard-impact" aria-labelledby="impact-title" className="mt-10 rounded-2xl border border-yellow-200 bg-white p-5 sm:p-8">
          <h3 id="impact-title" className="mb-6 text-3xl font-bold">Impact</h3>
          <dl className="grid gap-6 text-left md:grid-cols-3 md:gap-8">
            <div>
              <dt className="text-xl font-bold text-yellow-800">Easy to use</dt>
              <dd className="mt-2 leading-relaxed text-gray-700">We designed VarroaGuard to fit onto an existing hive so a beekeeper could start treatment with one button.</dd>
            </div>
            <div>
              <dt className="text-xl font-bold text-yellow-800">Efficient</dt>
              <dd className="mt-2 leading-relaxed text-gray-700">A planned phone alert would let beekeepers know as soon as the mite count reaches the treatment threshold.</dd>
            </div>
            <div>
              <dt className="text-xl font-bold text-yellow-800">Effective</dt>
              <dd className="mt-2 leading-relaxed text-gray-700">Our goal is to kill mites with carefully controlled heat while keeping the bees safe.</dd>
            </div>
          </dl>
        </section>
        <section id="varroaguard-iterations" className="mt-14" aria-labelledby="iterations-title">
          <h3 id="iterations-title" className="mb-8 text-3xl font-bold">Design Iterations</h3>
          <ul className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
            {innovationIterations.map(({ number, name, alt }) => (
              <li key={number} className="rounded-2xl border border-yellow-200 bg-white p-4">
                <figure>
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={`/images/varroaguard-iterations/${number}.webp`}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 44vw, 90vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <span className="block text-sm font-semibold text-yellow-800">Iteration {number}</span>
                    <span className="block text-lg font-bold">{name}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section id="core-values" className={styles.section} aria-labelledby="values-title">
        <h2 id="values-title">What We Stand For</h2>
        <p>The six FIRST LEGO League Core Values guide how we work together.</p>
        <ul className={styles.values}>
          {coreValues.map(({ name, image, description }) => (
            <li key={name}>
              <Image src={image} width={68} height={68} alt="" />
              <h3>{name}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>

        <section id="bee-the-change" aria-labelledby="bee-the-change-title" className="flex flex-col items-center gap-5 rounded-2xl border border-yellow-200 bg-white p-5 sm:p-8">
          <h3 id="bee-the-change-title" className="text-3xl font-bold">Bee The Change</h3>
          <div className="grid w-full grid-cols-2 gap-2 sm:gap-4">
            <Image
              src="/images/bee-the-change.webp"
              width={1600}
              height={1200}
              sizes="(min-width: 1220px) 520px, 46vw"
              alt="Honey jars and bee-themed gifts on the ConnecTech campaign table beside a Bee Facts display."
              className="aspect-square h-auto w-full rounded-xl object-cover"
            />
            <Image
              src="/images/bee-the-change-team.webp"
              width={1200}
              height={1600}
              sizes="(min-width: 1220px) 520px, 46vw"
              alt="Three ConnecTech teammates in yellow shirts stand behind the Bee The Change campaign table."
              className="aspect-square h-auto w-full rounded-xl object-cover object-top"
            />
          </div>
          <p className="w-full text-left text-lg leading-relaxed text-gray-700">
            Our Bee The Change campaign supports Pollinator Partnership Canada, a charity dedicated to{" "}
            <strong>DISCOVERY</strong>, raising awareness about pollinators, and creating an{" "}
            <strong>IMPACT</strong> on our ecosystems. Together, we can take action to protect Pollinators, People, and the Planet!
          </p>
        </section>

        <section id="team" className="mt-14" aria-labelledby="team-title">
          <h3 id="team-title" className="mb-8 text-3xl font-bold">Meet the Team</h3>
          <ul className="grid grid-cols-1 gap-6 text-left md:grid-cols-2">
            {bioglowTeam.map(({ name, portrait, value, why }) => (
              <li key={name} className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-md sm:p-6 md:last:odd:col-span-full">
                <Image
                  src={`/images/bioglow-team/${portrait}`}
                  alt={name}
                  width={80}
                  height={80}
                  className="size-20 shrink-0 rounded-xl shadow-lg"
                />
                <div>
                  <h4 className="text-lg font-semibold">{name}</h4>
                  <p className="mb-2 font-bold text-yellow-800">
                    <span className="sr-only">Favourite Core Value: </span>{value}
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600">{why}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section
        id="our-mission"
        className={`${styles.section} ${styles.sectionPanel}`}
        aria-labelledby="mission-title"
      >
        <h2 id="mission-title" className={styles.campaignBanner}>
          <a href="https://firstlikeagirl.com/boards/" target="_blank" rel="noreferrer">
            <Image
              src="/images/firstlikeagirl-mark.png"
              width={1200}
              height={153}
              alt="Official #FIRSTLikeAGirl campaign mark"
              sizes="(max-width: 700px) 88vw, (max-width: 1200px) 48vw, 600px"
            />
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </h2>
        <Image
          className={styles.campaignPhoto}
          src="/images/firstlikeagirl-team.webp"
          width={2048}
          height={1366}
          sizes="(max-width: 900px) 92vw, 820px"
          alt="Four ConnecTech teammates sitting together on a bench in their yellow team shirts."
        />
        <p className={styles.sectionLead}>
          #FIRSTLikeAGirl celebrates girls and women in FIRST and encourages
          more girls to see themselves in robotics. The campaign shows that
          girls can build, code, lead, and bring ideas that make every
          robotics team stronger.
        </p>
      </section>

      <KickoffGallery />
      <FllKickoffSection />

      <section
        id="consult"
        className={`${styles.section} ${styles.sectionPanel}`}
        aria-labelledby="consult-title"
      >
        <div className={styles.consultBanner}>
          <div>
            <h2 id="consult-title">ConnecTech <em>Consult</em></h2>
          </div>
          <Image
            className={styles.consultMark}
            src="/images/brand/connectech-official.png"
            width={180}
            height={180}
            alt=""
            sizes="(max-width: 700px) 100px, 160px"
          />
        </div>
        <p className={styles.sectionLead}>
          Starting a FIRST LEGO League team? We share what we have learned
          with new teams, free of charge.
        </p>
        <ul className={styles.consultTopics}>
          <li>
            <div>
              <h3>Build and code</h3>
              <p>Talk through robot design, programming and testing questions.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Work as a team</h3>
              <p>Find ways to plan, share roles and learn from each test.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Develop an idea</h3>
              <p>Shape and present your innovation project with confidence.</p>
            </div>
          </li>
        </ul>
        <a
          className={styles.achievement}
          href="https://www.bayviewglen.ca/the-glen-spring-26-robotics/"
          target="_blank"
          rel="noreferrer"
        >
          Our 2025–26 Ontario Provincial Championship <span aria-hidden="true">↗</span>
          <span className={styles.srOnly}>
            {" "}
            (school report, opens in a new tab)
          </span>
        </a>
        <a
          className={styles.consultAction}
          href="mailto:connectech27757@gmail.com?subject=ConnecTech%20Consult"
        >
          <span>Contact ConnecTech</span>
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section id="media" aria-labelledby="media-title">
        <div className={styles.mediaOverview}>
          <header className={styles.mediaHeading}>
            <h2 id="media-title">Our Media</h2>
            <p>For media inquiries, email <a href="mailto:connectech27757@gmail.com">connectech27757@gmail.com</a>.</p>
          </header>
          <div className={styles.mediaGrid}>
            {mediaChannels.map((channel) => (
              <article key={channel.name} className={styles.mediaCard}>
                <h3>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={channel.iconPath} />
                  </svg>
                  {channel.name}
                </h3>
                <figure>
                  <Image src={channel.photo} width={900} height={600} alt={channel.alt} unoptimized />
                  <figcaption><a href={channel.gallery}>{channel.caption}</a></figcaption>
                </figure>
                <a className={styles.channelLink} href={channel.href}>{channel.action}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link
          href="/"
          className={styles.footerBrand}
          aria-label="ConnecTech home"
        >
          <Image
            src="/images/brand/connectech-official.png"
            width={56}
            height={56}
            alt=""
            sizes="56px"
          />
          <span>
            ConnecTech <span className={styles.brandAccent}>27757</span>
            <small>BAYVIEW GLEN / TORONTO</small>
          </span>
        </Link>
        <nav aria-label="Team links" className={styles.teamLinks}>
          {mediaChannels.map(({ name, href }) => <a key={name} href={href}>{name}</a>)}
          <Link href="/unearthed">2025–26 season archive</Link>
        </nav>
      </footer>
      <AutoScrollButton pixelsPerFrame={1.5} />
    </main>
  );
}
