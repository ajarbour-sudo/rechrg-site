import type { Metadata } from "next";
import ChargeMeter from "./ChargeMeter";

/* ------------------------------------------------------------------
   The Comeback Season — sales page
   Source of truth for every customer-facing sentence: RECHRG_Offer_Doc.md
   (Offer Doc V3.0). Edit copy there first, then mirror it here.
   ------------------------------------------------------------------ */

const DM_URL = "https://ig.me/m/rechrghq";
const IG_URL = "https://www.instagram.com/rechrghq/";

export const metadata: Metadata = {
  title: "The Comeback Season | RECHRG",
  description:
    "Lose 15–20 lbs and get your energy back in 90 days, without missing a practice. Powered by the AT100 Method. Built for sports coaches.",
  alternates: { canonical: "/comeback" },
  openGraph: {
    type: "website",
    url: "/comeback",
    siteName: "RECHRG",
    title: "The Comeback Season | RECHRG",
    description:
      "Powered by the AT100 Method. Built for sports coaches. Eight founding spots. Enroll anytime, we start January 5th.",
  },
  twitter: { card: "summary_large_image" },
};

/* ---------- small building blocks ---------- */

function Battery({ level, cells = 4, size = "md" }: { level: number; cells?: number; size?: "sm" | "md" }) {
  return (
    <span className={`batt batt-${size}`} aria-hidden="true">
      {Array.from({ length: cells }, (_, i) => (
        <span key={i} className={i < level ? "on" : ""} />
      ))}
    </span>
  );
}

function Cta({ label = "DM READY", note = true }: { label?: string; note?: boolean }) {
  return (
    <div className="cta">
      <a className="btn" href={DM_URL} target="_blank" rel="noopener noreferrer">
        <Battery level={4} size="sm" />
        <span>{label}</span>
        <span className="visually-hidden"> (opens Instagram direct message to @rechrghq)</span>
      </a>
      {note && (
        <p className="cta-note">
          Send the word <strong>READY</strong> to @rechrghq on Instagram.{" "}
          <a href={IG_URL} target="_blank" rel="noopener noreferrer">
            Message not opening? Go to instagram.com/rechrghq
          </a>
        </p>
      )}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

/* ---------- page ---------- */

export default function ComebackPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="brand" aria-label="RECHRG, back to top">
            <img src="/rechrg-logo-sm.png" alt="" width={36} height={36} />
            <span>RECHRG</span>
          </a>
          <ChargeMeter />
          <a className="btn btn-sm" href={DM_URL} target="_blank" rel="noopener noreferrer">
            DM READY<span className="visually-hidden"> (opens Instagram)</span>
          </a>
        </div>
      </header>

      <main id="main">
        {/* ============ HERO ============ */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>The Comeback Season</h1>
              <p className="hero-promise">
                <strong>Lose 15–20 lbs and get your energy back in 90 days, without missing a practice.</strong>
              </p>
              <p className="hero-powered">Powered by the AT100 Method. Built for sports coaches.</p>
              <p className="hero-spots">
                <Battery level={4} size="sm" />
                <span>Eight founding spots. Enroll anytime, we start January 5th.</span>
              </p>
              <p className="disclaimer">
                <em>
                  Weight-loss goals are individualized. The 15–20 lb target is for eligible coaches, and results
                  vary.
                </em>
              </p>
              <Cta label="Start your comeback" />
            </div>
            <div className="hero-logo">
              <img src="/rechrg-logo.png" alt="RECHRG AT100 logo: Get back to 100." width={640} height={640} />
            </div>
          </div>
        </section>

        {/* ============ COACH, THIS ONE'S FOR YOU ============ */}
        <section className="sec">
          <div className="wrap narrow">
            <h2>Coach, this one's for you.</h2>
            <p className="lead">
              You spend your days developing people. You build plans, hold people accountable and push them to get
              better.
            </p>
            <p className="lead">Somewhere along the way, you stopped doing that for yourself.</p>
            <ul className="drain">
              <li>
                <Battery level={3} />
                <span>The weight crept up.</span>
              </li>
              <li>
                <Battery level={2} />
                <span>Your energy isn't what it used to be.</span>
              </li>
              <li>
                <Battery level={1} />
                <span>Your workouts come and go.</span>
              </li>
              <li>
                <Battery level={0} />
                <span>You eat whenever the schedule lets you.</span>
              </li>
            </ul>
            <p>And by the time you get home, the people who matter most get whatever you have left.</p>
            <p>You know what your best feels like. You just haven't felt it in a while.</p>
            <p className="kicker">It's time for your own comeback season.</p>
          </div>
        </section>

        {/* ============ MY STORY ============ */}
        <section className="sec sec-alt">
          <div className="wrap narrow story">
            <Eyebrow>My story</Eyebrow>
            <h2>I've lost this weight before. More than once.</h2>
            <p>In college I played baseball and couldn't gain weight to save my life. No matter what I ate, the scale read 170.</p>
            <p>A couple of years into coaching, I was at 210. Thanks, Southern BBQ and banana pudding.</p>
            <p>
              In 2014 I committed to dropping it. I followed the Bulletproof Diet and did two workouts a day. It held
              for a year or two, then the weight crept back. Another brute-force season of fasting and workouts brought
              it down again.
            </p>
            <p>
              Then COVID hit. Add a new coaching role and the drive to win, and nearly all my time went to my athletes
              and my job.
            </p>
            <figure className="photo photo-story">
              <img src="/photos/adam-coach.jpg" alt="Adam on the field during practice" width={760} height={1177} loading="lazy" />
            </figure>
            <p>
              I kept saying, "When the season ends, I'll do 75 Hard," or "Winter break is when I'll set my habits." It
              would last a couple of weeks. Then my attention went back to the team. Every time.
            </p>
            <p>
              I wanted to be in the best shape of my life for my wedding. I didn't make it. We were having an amazing
              season, and I had to stay locked in.
            </p>
            <p>There was always a reason to punt my health a little longer.</p>
            <p>Eventually, I realized something.</p>
            <blockquote className="pull">
              <p>
                <strong>I didn't have a discipline problem. I had a system problem.</strong>
              </p>
            </blockquote>
            <p>
              I was following health and fitness plans that weren't built for the realities of my profession. Every
              time my schedule changed, my plan fell apart.
            </p>
            <p>
              I didn't need another challenge, another extreme diet or another offseason reset. I needed a system that
              worked during the hardest parts of the year.
            </p>
            <p>
              This past fall, my wife Oriana and I built one: a way for a coach to do what the job demands, still get
              results and feel good doing it.
            </p>
            <p>Today I'm 20 lbs down. I'm stronger, I move better and I have more energy than I did 10 years ago.</p>
            <p className="kicker">That's AT100, and it's the system we're handing you.</p>
          </div>
        </section>

        {/* ============ PROMISE + PERFORMANCE TEAM ============ */}
        <section className="sec">
          <div className="wrap narrow">
            <Eyebrow>The promise</Eyebrow>
            <h2>For the next 90 days, you have a performance team.</h2>
            <p className="lead">
              The 15–20 lbs is the scoreboard. The real win is waking up with energy, walking into practice physically
              capable and having something left in the tank when you get home.
            </p>
            <ul className="someone">
              <li>Someone building your training plan.</li>
              <li>Someone reviewing your progress every week.</li>
              <li>Someone adjusting when the season gets demanding.</li>
            </ul>
            <p className="kicker">For 90 days, you get to be the person receiving the coaching.</p>
            <p className="fine">
              The 15–20 lb target is for coaches who have that much to lose. We set an appropriate, measurable goal
              together before you start.
            </p>
          </div>
        </section>

        {/* ============ WHAT IT TAKES ============ */}
        <section className="sec sec-alt">
          <div className="wrap">
            <Eyebrow>What it takes</Eyebrow>
            <h2>about 4–5 hours a week</h2>
            <ul className="tiles">
              <li>
                <span className="tile-num">3–4</span>
                <span>Three to four workouts a week, 45 minutes or less each.</span>
              </li>
              <li>
                <span className="tile-num">3</span>
                <span>Three small daily reps that fit into your existing routines.</span>
              </li>
              <li>
                <span className="tile-num">1</span>
                <span>One weekly check-in that takes under three minutes.</span>
              </li>
            </ul>
            <p className="center">We adjust it around the demands of your week.</p>
            <p className="center strong-line">No two-hour workouts. No mandatory meal-prep Sundays. No waiting for the offseason.</p>
          </div>
        </section>

        {/* ============ THE AT100 METHOD ============ */}
        <section className="sec method" id="method">
          <div className="wrap">
            <div className="sec-head">
              <Eyebrow>Why this is different</Eyebrow>
              <p className="lead">
                Most fitness programs assume a predictable schedule. Coaching isn't predictable: early mornings, late
                nights, recruiting trips, competition weekends, team meals and stretches of the year when your schedule
                isn't yours. You need a program built for the life you actually live.
              </p>
              <figure className="photo photo-travel">
                <img src="/photos/travel.jpg" alt="Adam and Oriana with their bags beside a plane before a team trip" width={1200} height={1135} loading="lazy" />
              </figure>
              <h2>
                The <span className="lime">AT100</span> Method
              </h2>
              <p className="lead">
                Three foundational pillars. Four execution principles. One personalized system built to get you back to
                100.
              </p>
            </div>
            <div className="pillars">
              <article className="pillar">
                <Battery level={1} cells={3} />
                <h3>TRAIN</h3>
                <p className="pillar-sub">
                  Rebuild your strength and confidence with training built around your fitness level, equipment and
                  schedule.
                </p>
                <ul>
                  <li>A personalized training track, whether you're starting over, already active or in the middle of your season.</li>
                  <li>Workouts of 45 minutes or less, three to four days a week.</li>
                  <li>Hotel and travel workouts.</li>
                  <li>Minimum workouts for your busiest days.</li>
                </ul>
              </article>
              <article className="pillar">
                <Battery level={2} cells={3} />
                <h3>FUEL</h3>
                <p className="pillar-sub">A practical nutrition strategy, not another restrictive diet.</p>
                <ul>
                  <li>Better food decisions without reorganizing your life.</li>
                  <li>A plan for team meals, restaurants and recruiting travel.</li>
                  <li>Simple, repeatable eating habits that fuel long workdays.</li>
                </ul>
                <p className="pillar-note">
                  No mandatory macro counting. No complicated supplement stacks. No unnecessary restrictions.
                </p>
              </article>
              <article className="pillar">
                <Battery level={3} cells={3} />
                <h3>RECOVER</h3>
                <p className="pillar-sub">Sleep, energy and routines you can actually keep.</p>
                <ul>
                  <li>Better sleep habits.</li>
                  <li>Managing your daily energy.</li>
                  <li>Realistic morning and evening routines.</li>
                  <li>A plan for your hardest weeks.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* ============ EXECUTION SYSTEM ============ */}
        <section className="sec exec" id="system">
          <div className="wrap">
            <div className="sec-head">
              <h2>The AT100 Execution System</h2>
              <p className="lead">
                Knowing what to do usually isn't the problem. Doing it consistently while managing the demands of
                coaching is. That's where AT100 is different.
              </p>
            </div>
            <ol className="steps">
              <li>
                <span className="step-num">01.</span>
                <div>
                  <h3>
                    ASSESS: <span>your Scouting Report.</span>
                  </h3>
                  <p>
                    We look at your habits, goals, schedule, training history and energy, plus what's kept you from
                    being consistent. We find your biggest limiting factor and set your starting point.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">02.</span>
                <div>
                  <h3>
                    PRIORITIZE: <span>your Game Plan.</span>
                  </h3>
                  <p>
                    Instead of dozens of changes, you get one clear priority, three daily reps and a training plan
                    fitted to your real week.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">03.</span>
                <div>
                  <h3>ADAPT.</h3>
                  <p>
                    When your schedule changes, your Game Plan changes with it. Recruiting trips, competition weekends
                    and demanding weeks are planned for, not treated as failures.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">04.</span>
                <div>
                  <h3>
                    ACCOUNT: <span>your weekly Film Review.</span>
                  </h3>
                  <p>
                    Every week we review your progress with personalized video feedback, track your weight trend, energy
                    and consistency, and adjust based on what's actually happening.
                  </p>
                </div>
              </li>
            </ol>
            <div className="exec-close">
              <p className="statement">One priority. Three daily reps. Weekly adjustments.</p>
              <p>You always know what matters most, what to do next and whether it's working.</p>
              <p className="kicker">Your life doesn't have to fit the program. The program fits your life.</p>
            </div>
          </div>
        </section>

        {/* ============ EXAMPLE GAME PLAN ============ */}
        <section className="sec sec-alt" id="game-plan">
          <div className="wrap">
            <div className="sec-head">
              <h2>What does this actually look like?</h2>
              <p className="lead">Here's an example Game Plan for a coach in the middle of their competitive season.</p>
            </div>

            <div className="dossier">
              <div className="dossier-panel">
                <h3 className="dossier-title">THE SCOUTING REPORT</h3>
                <dl className="report">
                  <div>
                    <dt>Starting weight:</dt>
                    <dd>220 lbs</dd>
                  </div>
                  <div>
                    <dt>90-day target:</dt>
                    <dd>205 lbs</dd>
                  </div>
                  <div>
                    <dt>Current schedule:</dt>
                    <dd>In-season</dd>
                  </div>
                  <div>
                    <dt>Biggest obstacle:</dt>
                    <dd>Inconsistent nutrition</dd>
                  </div>
                  <div>
                    <dt>Training availability:</dt>
                    <dd>Three days per week</dd>
                  </div>
                </dl>
              </div>

              <div className="dossier-panel dossier-plan">
                <h3 className="dossier-title">THE GAME PLAN</h3>
                <p className="priority">
                  Week 1 priority: <span className="tag">FUEL</span>
                </p>
                <p className="plan-label">Your three daily reps:</p>
                <ol className="reps">
                  <li>Include a protein source at breakfast.</li>
                  <li>Pack a planned snack before leaving for practice.</li>
                  <li>Decide on dinner before the workday ends.</li>
                </ol>
                <p className="plan-label">Your training:</p>
                <ul className="plan-list">
                  <li>Three 35-minute strength sessions.</li>
                  <li>A shorter hotel workout for travel days.</li>
                  <li>A minimum workout for days when the schedule gets away from you.</li>
                </ul>
              </div>
            </div>

            <div className="narrow after-dossier">
              <p>At the end of the week, we review your progress, check your consistency and adjust your Game Plan.</p>
              <p className="kicker">That's it. No guessing. No overwhelming list of new habits. No trying to change everything overnight.</p>
              <p className="fine">
                <em>This is an illustrative example. Your Game Plan will be built around your circumstances.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ============ YOUR 90 DAYS ============ */}
        <section className="sec" id="timeline">
          <div className="wrap">
            <div className="sec-head">
              <h2>Your 90 days</h2>
            </div>
            <ol className="phases" aria-label="The three phases of your 90 days">
              <li className="phase p1">
                <span className="phase-cell" aria-hidden="true" />
                <h3>
                  <span className="phase-weeks">Weeks 1–4:</span> THE RESET
                </h3>
                <p>
                  Build your foundation. We simplify your approach, set your priorities, build consistency and create
                  early momentum.
                </p>
              </li>
              <li className="phase p2">
                <span className="phase-cell" aria-hidden="true" />
                <h3>
                  <span className="phase-weeks">Weeks 5–8:</span> THE BUILD
                </h3>
                <p>
                  Build on what's working. We progress your training, refine your nutrition and adjust to how your body
                  and schedule respond.
                </p>
              </li>
              <li className="phase p3">
                <span className="phase-cell" aria-hidden="true" />
                <h3>
                  <span className="phase-weeks">Weeks 9–12:</span> OWN IT
                </h3>
                <p>
                  Make your results sustainable. We lock in what works, prepare for your next demanding stretch and
                  build your confidence managing your own performance.
                </p>
              </li>
            </ol>
            <div className="season-review narrow">
              <p>
                The final days are your Season Review: we review your results and build your maintenance Game Plan. The
                goal isn't to make you depend on us. It's to give you a system you can rely on.
              </p>
            </div>
          </div>
        </section>

        {/* ============ FOUNDERS ============ */}
        <section className="sec">
          <div className="wrap narrow">
            <h2>Built by people who understand coaching</h2>
            <div className="founders">
              <div className="founder">
                <img src="/photos/adam.jpg" alt="Adam Arbour outdoors with his dog" width={900} height={1110} loading="lazy" />
                <p>
                  I'm Adam Arbour, an NCAA Division I softball coach. I know the demands of this job because I'm living
                  them.
                </p>
              </div>
              <div className="founder">
                <img src="/photos/oriana.jpg" alt="Coach Oriana in her training gym" width={900} height={1200} loading="lazy" />
                <p>
                  My wife, Oriana, is a certified personal trainer and functional strength coach. She designs the
                  training behind every track and oversees the program's physical methodology.
                </p>
              </div>
            </div>
            <p className="lead">
              We understand the schedule. We understand the demands. And we understand how easy it is to put yourself
              last when your job is developing everyone else. That's why we built RECHRG.
            </p>
          </div>
        </section>

        {/* ============ FIT ============ */}
        <section className="sec sec-alt">
          <div className="wrap">
            <div className="fit">
              <div className="fit-col fit-yes">
                <h2>Who this is for</h2>
                <p>The Comeback Season is for coaches who:</p>
                <ul className="checks">
                  <li>Have gained unwanted weight and want to do something about it.</li>
                  <li>Feel their energy and physical confidence slipping.</li>
                  <li>Want a plan that fits around their job.</li>
                  <li>Are tired of starting over.</li>
                  <li>Want to be more present for the people they love.</li>
                  <li>Will commit to consistent action for 90 days.</li>
                </ul>
                <p>
                  You don't need to be in shape to start. You don't need a perfect schedule. You don't need to wait for
                  the offseason.
                </p>
                <p className="kicker">You do need to invest in yourself and execute the plan we build together.</p>
              </div>
              <div className="fit-col fit-no">
                <h2>Who this isn't for</h2>
                <p>This program isn't a fit if you:</p>
                <ul className="crosses">
                  <li>Want a quick fix, a crash diet or a 30-day shred.</li>
                  <li>Aren't willing to commit to an agreed training schedule and weekly check-ins.</li>
                  <li>Want a plan to buy and follow entirely on your own, without coaching.</li>
                  <li>Aren't willing to communicate when something isn't working.</li>
                </ul>
                <p>
                  Our founding program is designed for coaches who want to lose significant unwanted weight while
                  rebuilding their energy and physical confidence. If weight loss isn't your main goal, reach out and
                  we'll tell you whether the program fits.
                </p>
                <p className="fine">
                  We review relevant health conditions, injuries and medications during screening. Where appropriate,
                  we'll require medical clearance or recommend working with a qualified healthcare professional before
                  you begin.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PRIVACY ============ */}
        <section className="sec">
          <div className="wrap narrow">
            <div className="privacy">
              <h2>Your privacy</h2>
              <p>This is individual coaching, not a staff or athletic department initiative. You enroll on your own.</p>
              <p>
                Your individual progress and participation will not be shared with your employer or colleagues without
                your permission, except where legally required.
              </p>
              <p>
                Your personal coaching information is kept separate from the community. Joining community discussions
                and sharing your progress with other members are your choice.
              </p>
              <p className="kicker">Nobody at your program needs to know you're working with us.</p>
            </div>
          </div>
        </section>

        {/* ============ FOUNDING SEASON ============ */}
        <section className="sec founding">
          <div className="wrap narrow center">
            <h2>The founding season</h2>
            <div className="eight" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
            <p className="statement">Eight coaches. One comeback season.</p>
            <p className="founding-date">Enroll anytime, we start January 5th.</p>
            <p>Founding rate available for the first 8 coaches only.</p>
          </div>
        </section>

        {/* ============ INVESTMENT ============ */}
        <section className="sec investment" id="investment">
          <div className="wrap">
            <div className="price-card">
              <h2>Your investment</h2>
              <p className="plan-label lime">Everything included in your Comeback Season:</p>
              <ul className="checks price-list">
                <li>Your personalized Scouting Report and Game Plan.</li>
                <li>A private 1:1 kickoff session.</li>
                <li>Individualized training and nutrition strategies.</li>
                <li>Weekly check-ins and personalized video feedback.</li>
                <li>A private mid-program review.</li>
                <li>Weekday direct messaging, with replies within 24 hours.</li>
                <li>Access to The Coaches' Room, our private coach community.</li>
                <li>Travel, hotel and busy-week strategies.</li>
                <li>Ongoing adjustments based on your progress.</li>
                <li>A final Season Review and maintenance Game Plan.</li>
              </ul>
              <p className="price">
                <strong>
                  <span className="price-amt">$1,997</span> <span className="price-term">paid in full</span>
                </strong>
              </p>
              <p className="price-alt">Or three monthly payments of $697 ($2,091 total).</p>
              <p className="price-founding">Founding rate available for the first 8 coaches only. Future enrollment is planned at $2,497.</p>
              <p>
                This isn't a course you buy and figure out alone. It's coaching: a clear plan, accountability and support.
              </p>
              <Cta />
            </div>
          </div>
        </section>

        {/* ============ RESULTS COMMITMENT ============ */}
        <section className="sec">
          <div className="wrap narrow">
            <div className="commit">
              <Eyebrow>The AT100 Results Commitment</Eyebrow>
              <h2>Do the work. If you don't hit your goal, we'll coach you free for up to 90 more days.</h2>
              <p>At the start of your Comeback Season, we set an appropriate, measurable goal together.</p>
              <p>
                If you complete the agreed program requirements for 90 days and haven't reached that goal, we'll keep
                coaching you at no additional cost for up to another 90 days, as long as the goal remains appropriate
                for your health.
              </p>
              <p className="plan-label">To qualify, you'll need to:</p>
              <ul className="checks">
                <li>Complete your scheduled weekly check-ins and agreed progress measurements.</li>
                <li>Complete at least 80% of your agreed training sessions.</li>
                <li>Meet the measurable nutrition and daily habit requirements in your Game Plan.</li>
                <li>Communicate openly with us so we can make adjustments when needed.</li>
              </ul>
              <p className="fine">
                Your specific eligibility requirements, progress measurements and full AT100 Results Commitment terms
                will be documented and provided before you enroll, so you know exactly what is expected of both of us.
              </p>
              <p className="kicker">
                We provide the plan, coaching, accountability and adjustments. You provide the consistent effort. We're
                in this together.
              </p>
            </div>
          </div>
        </section>

        {/* ============ AFTER ============ */}
        <section className="sec sec-alt">
          <div className="wrap narrow">
            <h2>After the 90 days</h2>
            <p>
              You'll leave with a personalized maintenance Game Plan designed to help you sustain your results through
              the demands of coaching.
            </p>
            <p>
              If you want continued coaching, accountability and support, you can join Full Season, our optional
              ongoing performance membership. There's no obligation to continue.
            </p>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="sec" id="faq">
          <div className="wrap narrow">
            <h2>Questions coaches ask</h2>
            <div className="faq">
              <details className="faq-item">
                <summary>I'm in-season right now. Should I wait?</summary>
                <p>No. The program is built for the hardest parts of the year. Your Game Plan is set up for in-season weeks, and it changes when your schedule does.</p>
              </details>
              <details className="faq-item">
                <summary>I travel a lot for recruiting and competition. Will this still work?</summary>
                <p>Yes. You get hotel workouts, minimum workouts for chaotic days, and a plan for team meals, restaurants and travel.</p>
              </details>
              <details className="faq-item">
                <summary>Do I need a gym?</summary>
                <p>No. Your training is built around the equipment you actually have.</p>
              </details>
              <details className="faq-item">
                <summary>Do I have to count macros or follow a strict diet?</summary>
                <p>No. There's no mandatory macro counting, no supplement stacks and no unnecessary restrictions. You get simple habits that fit a coach's day.</p>
              </details>
              <details className="faq-item">
                <summary>I have an injury or a health condition. Can I still join?</summary>
                <p>Possibly. We review health conditions, injuries and medications during screening. Where it's appropriate, we'll require medical clearance before you start.</p>
              </details>
              <details className="faq-item">
                <summary>Will anyone at my program know I'm doing this?</summary>
                <p>No. You enroll on your own, and your progress isn't shared with your employer or colleagues without your permission.</p>
              </details>
              <details className="faq-item">
                <summary>Is this only for softball and baseball coaches?</summary>
                <p>No. It's for coaches in any sport, at any level.</p>
              </details>
              <details className="faq-item">
                <summary>What if I don't hit my goal?</summary>
                <p>If you complete the agreed requirements for 90 days and haven't reached your goal, we'll keep coaching you free for up to 90 more days. The full terms are provided before you enroll.</p>
              </details>
              <details className="faq-item">
                <summary>How do I sign up? Is there a sales call?</summary>
                <p>No sales call. DM READY to @rechrghq and we'll talk it through. If it's a fit, we'll send you a private enrollment link by DM, email or text.</p>
              </details>
            </div>
          </div>
        </section>

        {/* ============ CLOSE ============ */}
        <section className="sec close" id="ready">
          <div className="wrap narrow center">
            <figure className="photo photo-couple">
              <img src="/photos/couple.jpg" alt="Adam and Oriana together" width={1400} height={1288} loading="lazy" />
            </figure>
            <h2>Ready for your own comeback season?</h2>
            <div className="close-lines">
              <p>You don't have to wait for a less demanding season of life.</p>
              <p>You don't have to keep putting your health on hold.</p>
              <p>And you don't have to keep giving everyone else your best while running on empty.</p>
            </div>
            <p className="lead">You've spent enough time developing everyone else.</p>
            <p className="statement lime">It's your turn.</p>
            <p>If you're interested in one of our eight founding spots, DM @rechrghq on Instagram with:</p>
            <p className="ready-word">
              <strong>READY.</strong>
            </p>
            <Cta label="Start your comeback" />
            <p className="fine">
              We'll talk it through by DM: your goals, whether the program is a fit, any questions you have and how to
              get started. No sales call required.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <img src="/rechrg-logo-sm.png" alt="" width={64} height={64} />
          <p className="footer-brand">RECHRG</p>
          <p className="footer-tag">REFUSE TO RUN ON EMPTY. GET BACK TO 100.</p>
          <p className="footer-small">Powered by AT100.</p>
          <p className="footer-small">
            <a href="https://getbackto100.com">getbackto100.com</a> |{" "}
            <a href={IG_URL} target="_blank" rel="noopener noreferrer">
              @rechrghq
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
