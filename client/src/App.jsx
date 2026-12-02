
import React from "react";

import {
  Routes,
  Route,
  Link,
  useParams,
  Navigate,
  useNavigate,
} from "react-router-dom";

import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Droplets,
  Heart,
  Leaf,
  PawPrint,
  ShieldCheck,
  Users,
  HandHeart,
  CheckCircle2,
  MapPin,
  Sprout,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Header,
  Footer,
  PageIntro,
  SectionTitle,
  MissionIcon,
} from "./components";

import {
  missions,
  organisation,
  otherInitiatives,
  foundationValues,
  principles,
} from "./content";

import api from "./api";


// ============================================================
// SHARED ANIMATION SETTINGS
// ============================================================

const fade = {
  hidden: {
    opacity: 0,
    y: 18,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};


// ============================================================
// MISSION CARD COMPONENT
// ============================================================

function MissionCard({ mission }) {
  return (
    <motion.article
      className="mission-card"
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
    >
      <div className="mission-card-image">
        <img
          src={mission.image}
          alt={mission.title}
        />

        <span className="mission-number">
          {mission.number}
        </span>
      </div>

      <div className="mission-card-body">
        <div className="icon-bubble">
          <MissionIcon slug={mission.slug} />
        </div>

        <h3>{mission.title}</h3>

        <p>{mission.intro}</p>

        <Link
          to={
            mission.slug === "gaushala"
              ? "/gaushala"
              : `/missions/${mission.slug}`
          }
          className="text-link"
        >
          Explore Mission
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </motion.article>
  );
}

// ============================================================
// HOME PAGE
// ============================================================


function Home() {
  const missionStories = [
    {
      number: "01",
      eyebrow: "Education and opportunity",
      title: "A child's background should never decide how far they can go.",
      description:
        "Education gives people more than information. It helps them develop confidence, make informed decisions, discover their abilities and participate more fully in society. Yet many families face difficulties that make regular learning harder to access.",
      paragraphs: [
        "A child may have the desire to study but lack books, stationery, a suitable place to learn or someone who can provide additional guidance. Some students need encouragement to continue their education, while others need access to digital resources and practical learning opportunities.",
        "The Foundation hopes to develop education-focused initiatives that recognise these different needs. Our intention is to support learning opportunities for children from economically weaker backgrounds, encourage girls' education and help young people develop the confidence and skills needed for the future.",
        "We also recognise that learning does not end with school. Adult education, digital awareness, vocational skills and opportunities for continued learning can help individuals become more independent and better prepared for changing circumstances.",
      ],
      priorities: [
        "Learning support and educational resources",
        "Books, stationery and study materials",
        "Encouragement for girls' education",
        "Scholarships and educational assistance, subject to resources",
        "Digital literacy and computer awareness",
        "Libraries and opportunities for continued learning",
        "Vocational and practical skill development",
      ],
      closing:
        "Our hope is to help create an environment in which children are encouraged to ask questions, explore their interests and continue learning without feeling that their circumstances have already decided their future.",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
      link: "/missions",
      button: "Explore Education Mission",
    },
    {
      number: "02",
      eyebrow: "Environmental responsibility",
      title: "The rivers we protect today are part of the world we leave tomorrow.",
      description:
        "Rivers are much more than flowing water. They support communities, agriculture, wildlife, livelihoods and ecosystems. Their condition is closely connected with the choices people make every day.",
      paragraphs: [
        "Plastic waste, careless disposal of household garbage, untreated waste and a lack of public awareness can place pressure on river environments. Pollution is not only a problem at the riverbank; it is also connected to how communities manage waste and understand their surroundings.",
        "The Foundation aims to develop awareness and conservation activities relating to the cleanliness of the Ganga and Yamuna. We hope to encourage responsible waste practices, community participation, plantation and learning about the importance of healthy water systems.",
        "Any future clean-up or restoration activity would need to be planned with appropriate permissions, local coordination and safe waste-handling arrangements. We believe that environmental work should be organised responsibly rather than treated as a one-day activity.",
      ],
      priorities: [
        "Public awareness about river pollution",
        "Responsible disposal and segregation of waste",
        "Reducing the use and careless disposal of plastic",
        "Community participation in cleanliness activities",
        "Tree plantation and care for green spaces",
        "Water conservation awareness",
        "Collaboration with local environmental groups",
      ],
      closing:
        "A cleaner river environment requires more than occasional attention. It grows from everyday responsibility, informed communities and a willingness to protect shared natural resources.",
      image:
        "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=1400&q=85",
      link: "/missions",
      button: "Explore Environmental Mission",
    },
    {
      number: "03",
      eyebrow: "Animal welfare and compassion",
      title: "Care should not stop when an animal cannot speak for itself.",
      description:
        "Animals depend on people for food, water, protection and medical attention in many circumstances. Their welfare requires patience and consistent responsibility, not just good intentions.",
      paragraphs: [
        "A healthy and safe shelter requires everyday attention. Clean drinking water, suitable fodder, adequate shelter, hygienic surroundings and access to veterinary care are all important parts of responsible animal management.",
        "The Foundation has stated that it owns an existing Gaushala. We believe that the welfare of animals should remain central to the way such a facility is maintained. Information about the location, animal count, facilities and veterinary arrangements will be shared after the details have been verified.",
        "Our intended approach to animal welfare includes responsible care, awareness against cruelty, attention to injured or vulnerable animals where capacity permits and cooperation with qualified veterinary professionals.",
      ],
      priorities: [
        "Suitable fodder and regular access to clean water",
        "Veterinary consultation and medical attention",
        "Clean and appropriately maintained shelter",
        "Preventive healthcare under veterinary guidance",
        "Responsible handling and animal safety",
        "Awareness about kindness and protection of animals",
        "Careful records and transparent information",
      ],
      closing:
        "For us, compassion should be visible in everyday care. The needs of every animal deserve thoughtful attention, and the responsibilities of a Gaushala should be taken seriously throughout the year.",
      image:
        "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1400&q=85",
      link: "/gaushala",
      button: "Explore Gaushala and Animal Care",
    },
  ];

  const programmeSteps = [
    {
      number: "01",
      title: "Understand the real need",
      text:
        "Before planning an activity, we aim to understand the people, animals or environment concerned. Listening to local communities and learning about existing challenges helps ensure that a proposed programme responds to a genuine need.",
    },
    {
      number: "02",
      title: "Plan with care",
      text:
        "A meaningful initiative requires a clear purpose, realistic objectives, suitable resources and responsible people. We want our plans to consider practical requirements instead of relying only on attractive promises.",
    },
    {
      number: "03",
      title: "Work with the right people",
      text:
        "Teachers, veterinarians, environmental organisations, community groups and other knowledgeable partners can bring valuable experience. We hope to build relationships that strengthen the quality and responsibility of future activities.",
    },
    {
      number: "04",
      title: "Use resources responsibly",
      text:
        "Resources entrusted to a charitable organisation carry a responsibility. We intend to maintain appropriate records, support genuine programme needs and follow the Foundation's financial and administrative responsibilities.",
    },
    {
      number: "05",
      title: "Review and communicate",
      text:
        "We want to learn from activities, review what worked and identify what needs improvement. Verified updates, appropriate documentation and honest communication should remain part of the process.",
    },
  ];

  const additionalCauses = [
    {
      title: "Healthcare and medical assistance",
      description:
        "Supporting charitable objectives connected with health awareness, medical assistance and access to care for people who may need support. Any programme would depend on available resources and appropriate professional involvement.",
    },
    {
      title: "Women empowerment",
      description:
        "Encouraging opportunities for women through education, awareness, practical skills and initiatives that support confidence, independence and participation in community life.",
    },
    {
      title: "Child welfare",
      description:
        "Recognising the importance of children's safety, education, development and dignity. We hope to support activities that contribute to a more caring and supportive environment for children.",
    },
    {
      title: "Food, clothing and basic needs",
      description:
        "Exploring responsible forms of assistance for people facing difficult circumstances, including support connected with essential needs, subject to genuine requirements and available resources.",
    },
    {
      title: "Senior citizen welfare",
      description:
        "Promoting dignity, respect and social care for older people. Our wider charitable vision recognises the importance of companionship, community participation and appropriate assistance.",
    },
    {
      title: "Youth and vocational development",
      description:
        "Encouraging young people to build practical abilities, develop confidence and explore opportunities for learning, employment preparation and personal growth.",
    },
    {
      title: "Disaster relief and public assistance",
      description:
        "Recognising the importance of organised support during difficult circumstances. Any relief activity should be based on genuine needs, coordination and responsible distribution of assistance.",
    },
    {
      title: "Arts, culture and heritage",
      description:
        "Supporting the value of cultural expression, traditional knowledge, creativity and activities that help communities appreciate and preserve their shared heritage.",
    },
    {
      title: "Community development",
      description:
        "Encouraging local participation, awareness, cooperation and practical initiatives that can contribute to stronger and more informed communities.",
    },
  ];

  const participationOptions = [
    {
      icon: <BookOpen />,
      title: "Teachers and educators",
      text:
        "People with teaching experience can share ideas about learning support, educational resources, student guidance and ways to make learning more accessible.",
      action: "Share your interest",
    },
    {
      icon: <Leaf />,
      title: "Environmental volunteers",
      text:
        "People interested in conservation can help explore awareness activities, responsible waste practices and community participation in environmental protection.",
      action: "Join the community",
    },
    {
      icon: <PawPrint />,
      title: "Animal care professionals",
      text:
        "Veterinarians and people with relevant animal-care experience can contribute knowledge about responsible welfare practices and appropriate care arrangements.",
      action: "Connect with us",
    },
    {
      icon: <Heart />,
      title: "Supporters and donors",
      text:
        "People who believe in the Foundation's objectives can enquire about supporting its charitable purposes and receive verified contribution information.",
      action: "Explore support",
    },
  ];

  const questions = [
    {
      question: "Has the Foundation completed any projects?",
      answer:
        "The Foundation is still developing its education and river-cleanliness programmes. We are not presenting uncompleted plans as achievements. Verified updates will be shared as activities take place.",
    },
    {
      question: "What are the Foundation's main areas of work?",
      answer:
        "Our three central missions are education, cleanliness and environmental responsibility relating to the Ganga and Yamuna, and Gaushala and animal welfare. The Trust Deed also describes other charitable objectives.",
    },
    {
      question: "Does the Foundation have a Gaushala?",
      answer:
        "The Foundation has stated that it owns an existing Gaushala. Its location, animal count, facilities and other operational details will be published after verification.",
    },
    {
      question: "Can I volunteer with the Foundation?",
      answer:
        "You can submit your interest through the Get Involved page. The Foundation can then consider suitable ways to connect your skills and interests with its developing programmes.",
    },
    {
      question: "Can I make an online donation through this website?",
      answer:
        "The current donation form records a donation enquiry only. It does not collect online payments. Please wait for verified contribution instructions from the Foundation and do not transfer money to personal accounts.",
    },
    {
      question: "Will donations receive an 80G tax benefit?",
      answer:
        "Any tax benefit depends on the Foundation's valid approval and the applicable legal conditions. Donors should verify the approval certificate and the relevant requirements before claiming a deduction.",
    },
  ];

  return (
    <>
      {/* ==================================================
          1. HERO
      ================================================== */}

      <section className="hero home-hero">
        <div className="hero-image" />
        <div className="home-hero-overlay" />

        <div className="container hero-content">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow eyebrow-light home-hero-label">
              Nayi Soch Ki Nayi Udaan Foundation
            </span>

            <h1>
              A New Thought.
              <br />
              <em>A Better Tomorrow.</em>
            </h1>

            <p className="home-hero-description">
              A child's opportunity, a cleaner natural environment
              and a life treated with compassion may seem like
              different causes. To us, they are connected by one
              belief: a better society begins when we take
              responsibility for one another.
            </p>

            <div className="hero-actions">
              <Link className="btn" to="/missions">
                Discover Our Missions
                <ArrowRight size={17} />
              </Link>

              <Link className="btn btn-outline-light" to="/about">
                About Our Foundation
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="home-hero-caption">
              <span className="home-caption-line" />
              A new beginning, guided by purpose.
            </div>
          </motion.div>
        </div>

        <div className="hero-note">
          <span className="dot" />
          Thoughtful action. Honest beginnings. Shared responsibility.
        </div>
      </section>


      {/* ==================================================
          2. OUR FOUR CORE BELIEFS
      ================================================== */}

      <section className="home-belief-strip">
        <div className="container home-belief-grid">
          <div>
            <BookOpen />
            <span>Learning for everyone</span>
          </div>

          <div>
            <Droplets />
            <span>Respect for nature</span>
          </div>

          <div>
            <PawPrint />
            <span>Kindness towards animals</span>
          </div>

          <div>
            <ShieldCheck />
            <span>Responsible service</span>
          </div>
        </div>
      </section>


      {/* ==================================================
          3. WHY THE FOUNDATION EXISTS
      ================================================== */}

      <section className="section home-introduction">
        <div className="container home-intro-grid">

          <motion.div
            className="home-intro-visual"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85"
              alt="Children learning together"
            />

            <div className="home-image-note">
              <span className="home-image-note-icon">
                <Sprout size={23} />
              </span>

              <div>
                <b>A purpose that brings us together</b>
                <span>
                  Thoughtful beginnings can open the door to meaningful change.
                </span>
              </div>
            </div>
          </motion.div>


          <motion.div
            className="home-intro-copy"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">
              More than a name. A shared responsibility.
            </span>

            <h2 className="editorial-heading">
              We believe a better tomorrow is something we build together.
            </h2>

            <p className="lead-copy">
              Nayi Soch Ki Nayi Udaan Foundation was established
              with the intention of contributing to a society in
              which people are treated with dignity, natural
              resources are respected and animals receive
              compassionate care.
            </p>

            <p>
              The word "Nayi Soch" represents the importance of
              looking at familiar problems with fresh understanding.
              "Nayi Udaan" reflects the hope that every person and
              every community should have the opportunity to move
              towards a better future.
            </p>

            <p>
              We understand that social challenges are connected.
              A child's education is influenced by family
              circumstances and access to resources. Environmental
              health is influenced by community habits and public
              awareness. Animal welfare depends on consistent care,
              responsible management and compassion.
            </p>

            <p>
              This is why our charitable vision brings together
              different areas of service. We want our work to be
              guided by practical understanding rather than
              promises that are difficult to fulfil.
            </p>

            <p>
              Our journey is at an early stage. We are building
              the groundwork, developing programme plans and
              working towards creating a responsible foundation
              for future activities.
            </p>

            <Link className="text-link" to="/about">
              Learn more about our identity
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

        </div>
      </section>


      {/* ==================================================
          4. THE KIND OF FUTURE WE WANT TO HELP CREATE
      ================================================== */}

      <section className="section section-soft home-vision-section">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">The idea behind our work</span>

            <h2 className="editorial-heading">
              Imagine a society where care becomes a part of everyday life.
            </h2>

            <p>
              We believe progress should be visible not only in
              buildings or numbers, but also in the opportunities
              people receive, the environment they live in and
              the way living beings are treated.
            </p>
          </div>


          <div className="home-vision-grid">

            <article className="home-vision-card">
              <span className="home-vision-icon">
                <BookOpen size={26} />
              </span>

              <span className="eyebrow">For people</span>

              <h3>
                A future where opportunity is not limited by circumstance.
              </h3>

              <p>
                We hope to encourage access to learning, educational
                assistance and practical skills so that individuals
                can discover their abilities and take greater
                control of their futures.
              </p>
            </article>


            <article className="home-vision-card">
              <span className="home-vision-icon">
                <Leaf size={26} />
              </span>

              <span className="eyebrow">For the environment</span>

              <h3>
                A future where protecting nature is everyone's responsibility.
              </h3>

              <p>
                We hope to encourage communities to understand
                their relationship with rivers, water, trees and
                natural surroundings, and to take part in
                responsible environmental practices.
              </p>
            </article>


            <article className="home-vision-card">
              <span className="home-vision-icon">
                <PawPrint size={26} />
              </span>

              <span className="eyebrow">For animals</span>

              <h3>
                A future where compassion is reflected in everyday care.
              </h3>

              <p>
                We hope to promote humane treatment, responsible
                shelter management and awareness of the needs
                of animals that depend on people for protection
                and care.
              </p>
            </article>

          </div>
        </div>
      </section>


      {/* ==================================================
          5. OUR THREE CENTRAL MISSIONS
      ================================================== */}

      <section className="section home-missions-overview">
        <div className="container">

          <div className="home-section-heading">
            <div>
              <span className="eyebrow">Our central commitments</span>

              <h2 className="editorial-heading">
                Three missions. One purpose.
              </h2>
            </div>

            <p>
              Our main missions focus on education, the cleanliness
              of the Ganga and Yamuna, and Gaushala and animal
              welfare. Each represents an important part of the
              Foundation's broader charitable vision.
            </p>
          </div>

          <div className="mission-grid">
            {missions.map((mission) => (
              <MissionCard
                key={mission.slug}
                mission={mission}
              />
            ))}
          </div>

        </div>
      </section>


      {/* ==================================================
          6. UNIQUE, DETAILED CONTENT FOR EACH MISSION
      ================================================== */}

      <section className="section home-mission-stories">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">A closer look at our priorities</span>

            <h2 className="editorial-heading">
              Every cause deserves understanding, planning and care.
            </h2>

            <p>
              These sections explain what each mission means to
              us, the challenges we recognise and the kinds of
              programmes we hope to develop. They describe our
              direction, not a claim that these activities have
              already been completed.
            </p>
          </div>


          <div className="home-feature-list">

            {missionStories.map((story, index) => (

              <motion.article
                className={`home-mission-feature ${
                  index % 2 === 1 ? "reverse" : ""
                }`}
                key={story.number}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: 0.65,
                }}
              >

                <div className="home-mission-image">
                  <img
                    src={story.image}
                    alt={story.eyebrow}
                  />

                  <span className="home-mission-image-label">
                    MISSION {story.number}
                  </span>
                </div>


                <div className="home-mission-copy">

                  <span className="eyebrow">
                    {story.eyebrow}
                  </span>

                  <h3>
                    {story.title}
                  </h3>

                  <p className="home-mission-intro">
                    {story.description}
                  </p>


                  {story.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>
                      {paragraph}
                    </p>
                  ))}


                  <div className="home-focus-panel">

                    <b>
                      What we hope to focus on
                    </b>

                    <div className="home-focus-list">
                      {story.priorities.map((priority) => (

                        <div
                          className="home-focus-item"
                          key={priority}
                        >
                          <CheckCircle2 size={17} />

                          <span>
                            {priority}
                          </span>
                        </div>

                      ))}
                    </div>

                  </div>


                  <p className="home-mission-closing">
                    {story.closing}
                  </p>


                  <Link
                    to={story.link}
                    className="text-link"
                  >
                    {story.button}
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </motion.article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          7. OTHER CHARITABLE OBJECTIVES
      ================================================== */}

      <section className="section section-soft home-other-initiatives">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              A wider charitable vision
            </span>

            <h2 className="editorial-heading">
              Our commitment to society extends beyond three missions.
            </h2>

            <p>
              The Foundation's charitable vision includes several
              other areas of public benefit. These objectives
              recognise that communities have different needs
              at different stages of life.

              We hope to explore suitable initiatives as resources,
              permissions and partnerships allow.
            </p>
          </div>


          <div className="home-initiative-grid">

            {additionalCauses.map((cause, index) => (

              <motion.article
                className="home-initiative-card"
                key={cause.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
              >

                <span className="home-initiative-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="home-initiative-icon">
                  <HandHeart size={22} />
                </span>

                <h3>
                  {cause.title}
                </h3>

                <p>
                  {cause.description}
                </p>

                <span className="home-initiative-status">
                  Charitable objective / proposed area
                </span>

              </motion.article>

            ))}

          </div>


          <div className="home-other-link">
            <Link
              to="/other-initiatives"
              className="btn btn-outline"
            >
              Explore All Initiatives
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>


      {/* ==================================================
          8. HOW WE PLAN TO TURN IDEAS INTO ACTION
      ================================================== */}

      <section className="section home-approach">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              From intention to implementation
            </span>

            <h2 className="editorial-heading">
              We want every step to have a purpose.
            </h2>

            <p>
              Good intentions are only a beginning. Responsible
              charitable work also requires preparation,
              suitable people, thoughtful use of resources and
              a willingness to learn.
            </p>
          </div>


          <div className="home-process-grid">

            {programmeSteps.map((step) => (

              <article
                className="home-process-card"
                key={step.number}
              >

                <span className="home-process-number">
                  STEP {step.number}
                </span>

                <div className="home-process-line" />

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.text}
                </p>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          9. HOW WE THINK ABOUT DONATIONS
      ================================================== */}

      <section className="section section-soft home-donation-explainer">
        <div className="container home-donation-grid">

          <div>
            <span className="eyebrow">
              Supporting charitable work
            </span>

            <h2 className="editorial-heading">
              Every contribution deserves responsibility.
            </h2>

            <p className="lead-copy">
              A donation is more than a financial contribution.
              It represents the trust someone places in an
              organisation and its purpose.
            </p>

            <p>
              We believe people should be able to understand
              the purpose for which they are considering
              contributing. The Foundation aims to communicate
              its charitable objectives clearly and share
              verified information about the use of resources.
            </p>

            <p>
              Contributions may be considered in relation to
              general charitable support, educational objectives,
              environmental initiatives or verified Gaushala
              requirements, subject to the Foundation's
              applicable processes and requirements.
            </p>

            <Link
              className="text-link"
              to="/donate"
            >
              Read about donation enquiries
              <ArrowUpRight size={17} />
            </Link>
          </div>


          <div className="home-donation-points">

            <div>
              <span>01</span>

              <div>
                <b>Understand the purpose</b>
                <p>
                  Know which charitable objective you wish
                  to support.
                </p>
              </div>
            </div>


            <div>
              <span>02</span>

              <div>
                <b>Receive verified instructions</b>
                <p>
                  Use only contribution details officially
                  confirmed by the Foundation.
                </p>
              </div>
            </div>


            <div>
              <span>03</span>

              <div>
                <b>Maintain appropriate records</b>
                <p>
                  Contributions and their use should be
                  handled through proper organisational
                  processes and records.
                </p>
              </div>
            </div>


            <div>
              <span>04</span>

              <div>
                <b>Share information honestly</b>
                <p>
                  Programme information and verified updates
                  should be communicated responsibly.
                </p>
              </div>
            </div>


            <div className="notice">
              <b>Important donation information</b>

              <p>
                The current website form records a donation
                enquiry only. It does not collect online
                payments. Do not transfer money to personal
                accounts or rely on unverified payment
                instructions.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ==================================================
          10. HOW PEOPLE CAN PARTICIPATE
      ================================================== */}

      <section className="section home-get-involved">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              Every person can contribute differently
            </span>

            <h2 className="editorial-heading">
              A stronger community begins when people take part.
            </h2>

            <p>
              Not everyone supports a cause in the same way.
              Some people share professional knowledge, some
              offer their time, and others help through
              responsible financial support or partnerships.
            </p>
          </div>


          <div className="home-help-grid">

            {participationOptions.map((option) => (

              <article
                className="home-help-card"
                key={option.title}
              >

                <span className="home-help-icon">
                  {option.icon}
                </span>

                <h3>
                  {option.title}
                </h3>

                <p>
                  {option.text}
                </p>

                <Link
                  to={
                    option.title === "Supporters and donors"
                      ? "/donate"
                      : "/get-involved"
                  }
                  className="text-link"
                >
                  {option.action}
                  <ArrowUpRight size={16} />
                </Link>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          11. OUR CURRENT STAGE
      ================================================== */}

      <section className="section home-current-stage">
        <div className="container home-stage-grid">

          <div>
            <span className="eyebrow">
              Our journey so far
            </span>

            <h2 className="editorial-heading">
              A beginning built on purpose, not exaggerated claims.
            </h2>

            <p className="lead-copy">
              The Foundation was established in 2025 with
              charitable objectives covering education,
              environmental protection, animal welfare and
              other areas of public benefit.
            </p>

            <p>
              At present, our education and river-cleanliness
              initiatives are in the programme-development
              stage. We are working towards establishing a
              responsible basis for future activities.
            </p>

            <p>
              The Foundation has stated that it owns an
              existing Gaushala. Details about the location,
              animal count, facilities and care arrangements
              will be shared after verification.
            </p>

            <p>
              We understand that trust cannot be built through
              promises alone. It must grow through accurate
              communication, responsible decisions and
              information that people can rely on.
            </p>

            <Link
              to="/journey"
              className="text-link"
            >
              Read our Foundation journey
              <ArrowUpRight size={17} />
            </Link>
          </div>


          <div className="home-stage-card">

            <div className="home-stage-card-top">
              <Sprout size={34} />

              <span>
                OUR CURRENT JOURNEY
              </span>
            </div>


            <div className="home-stage-step">
              <span className="home-stage-dot active" />

              <div>
                <b>2025 — Foundation established</b>

                <p>
                  The Foundation's charitable objectives
                  were set out in the Trust Deed.
                </p>
              </div>
            </div>


            <div className="home-stage-step">
              <span className="home-stage-dot" />

              <div>
                <b>Present — Programme development</b>

                <p>
                  Preparing plans, reviewing needs and
                  developing the groundwork for future work.
                </p>
              </div>
            </div>


            <div className="home-stage-step">
              <span className="home-stage-dot" />

              <div>
                <b>Looking ahead — Responsible implementation</b>

                <p>
                  Sharing verified programme activities,
                  partnerships and updates as work progresses.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ==================================================
          12. OUR TRANSPARENCY PROMISE
      ================================================== */}

      <section className="section home-honesty-section">
        <div className="container">

          <div className="home-honesty">

            <div className="home-honesty-symbol">
              <ShieldCheck
                size={48}
                strokeWidth={1.3}
              />
            </div>


            <div className="home-honesty-content">

              <span className="eyebrow eyebrow-light">
                Our promise to the community
              </span>

              <h2>
                We would rather share an honest beginning
                than a story that is not ours to tell.
              </h2>

              <p>
                We know that people deserve clear information
                when they decide to trust a charitable
                organisation. That is why we want our website
                to distinguish between objectives, planned
                activities and work that has actually taken place.
              </p>

              <p>
                We will not invent project photographs,
                beneficiary figures, donation totals or
                programme achievements. We intend to share
                information when it has been confirmed and
                can be responsibly communicated.
              </p>

              <p>
                Our goal is to build a foundation where
                responsibility is part of the work itself,
                not just a sentence written on a website.
              </p>

              <Link
                to="/transparency"
                className="btn btn-light"
              >
                Visit Transparency Page
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* ==================================================
          13. FREQUENTLY ASKED QUESTIONS
      ================================================== */}

      <section className="section section-soft home-faq-section">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              Questions and answers
            </span>

            <h2 className="editorial-heading">
              A little more about the Foundation.
            </h2>

            <p>
              We believe people should be able to understand
              who we are, what we hope to do and how they
              can connect with us.
            </p>
          </div>


          <div className="home-faq-list">

            {questions.map((item, index) => (

              <article
                className="home-faq-item"
                key={item.question}
              >

                <span className="home-faq-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>
                    {item.question}
                  </h3>

                  <p>
                    {item.answer}
                  </p>
                </div>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          14. FINAL CALL TO ACTION
      ================================================== */}

      <section className="section home-final-cta-section">
        <div className="container">

          <div className="home-final-cta">

            <div>
              <span className="eyebrow eyebrow-light">
                A better tomorrow begins with all of us
              </span>

              <h2>
                Let's make kindness, opportunity and
                responsibility part of our shared future.
              </h2>

              <p>
                Whether you want to understand our missions,
                explore volunteering, discuss a partnership
                or make a donation enquiry, we welcome
                meaningful conversations.
              </p>

              <div className="hero-actions">

                <Link
                  to="/get-involved"
                  className="btn btn-light"
                >
                  Get Involved
                  <Heart size={16} />
                </Link>

                <Link
                  to="/contact"
                  className="btn btn-outline-light"
                >
                  Contact the Foundation
                  <ArrowRight size={16} />
                </Link>

              </div>

              <small className="home-donation-note">
                The current donation form records an enquiry
                only. Online payment is not enabled.
              </small>
            </div>


            <div className="home-final-cta-art">
              <Sprout
                size={125}
                strokeWidth={0.8}
              />
            </div>

          </div>

        </div>
      </section>
    </>
  );
}



// ============================================================
// MAIN APP COMPONENT
// ============================================================

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        {/* Temporary fallback until other page components are added */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <Footer />
    </>
  );
}



export default App;