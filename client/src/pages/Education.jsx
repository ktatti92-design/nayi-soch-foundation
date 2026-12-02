
import React from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Heart,
  Lightbulb,
  BookMarked,
  Users,
  Laptop,
  School,
  HandHeart,
  Pencil,
  CheckCircle2,
  Target,
  Globe,
  Sparkles,
  Quote,
  HeartHandshake,
  Baby,
  Library,
  BriefcaseBusiness,
} from 'lucide-react';

import './Education.css';


// ============================================================
// EDUCATION FOR ALL PAGE
// NAYI SOCH KI NAYI UDAAN FOUNDATION
// ============================================================

const educationPrograms = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Access to Quality Education',
    description:
      'Every child deserves the opportunity to learn, explore and discover their abilities. We aim to support children from economically weaker backgrounds by encouraging access to meaningful, inclusive and quality education.',
    details: [
      'Encouraging school enrolment and regular attendance.',
      'Supporting access to essential learning resources.',
      'Promoting a safe and welcoming learning environment.',
      'Helping children build strong academic foundations.',
    ],
  },

  {
    number: '02',
    icon: GraduationCap,
    title: 'Education for the Girl Child',
    description:
      'A girl who receives an education gains more than knowledge. She gains confidence, independence and the ability to make informed choices. We believe that every girl should be encouraged to learn and pursue her ambitions.',
    details: [
      'Creating awareness about the importance of girls’ education.',
      'Encouraging families to support continued schooling.',
      'Exploring scholarship and educational assistance opportunities.',
      'Promoting confidence, equality and leadership among girls.',
    ],
  },

  {
    number: '03',
    icon: Pencil,
    title: 'Books, Stationery and Learning Materials',
    description:
      'A shortage of basic school supplies should never become a reason for a child to stop learning. We aim to help make essential educational materials more accessible to children who need them.',
    details: [
      'School books and notebooks.',
      'Pens, pencils, geometry boxes and stationery.',
      'Drawing and creative learning materials.',
      'Other essential resources based on identified needs.',
    ],
  },

  {
    number: '04',
    icon: Laptop,
    title: 'Digital Literacy and Technology',
    description:
      'The world is changing, and children should have the opportunity to understand it. Digital literacy can help young learners access information, develop practical skills and prepare for future opportunities.',
    details: [
      'Basic computer awareness and digital skills.',
      'Responsible use of the internet and technology.',
      'Introduction to digital learning resources.',
      'Encouraging curiosity and practical problem-solving.',
    ],
  },

  {
    number: '05',
    icon: Library,
    title: 'Libraries and Reading Culture',
    description:
      'Reading opens doors to imagination, knowledge and new possibilities. We want to encourage a culture where children have access to books and feel excited about learning beyond their classrooms.',
    details: [
      'Encouraging reading habits among children.',
      'Supporting access to age-appropriate books.',
      'Promoting storytelling and group reading activities.',
      'Creating interest in literature, language and general knowledge.',
    ],
  },

  {
    number: '06',
    icon: Lightbulb,
    title: 'Skill Development and Vocational Learning',
    description:
      'Education should help people build confidence and become capable of shaping their own futures. Alongside academic learning, practical skills can create pathways towards employment, self-reliance and entrepreneurship.',
    details: [
      'Exploring vocational and practical training opportunities.',
      'Encouraging communication and life skills.',
      'Supporting basic professional and workplace awareness.',
      'Promoting learning opportunities for young people and adults.',
    ],
  },

  {
    number: '07',
    icon: School,
    title: 'Traditional and Value-Based Learning',
    description:
      'Education can connect us with both the opportunities of tomorrow and the wisdom of our cultural heritage. We value learning that encourages knowledge, discipline, respect and a sense of responsibility.',
    details: [
      'Encouraging interest in Sanskrit and Indian knowledge traditions.',
      'Exploring Gurukul-oriented educational initiatives.',
      'Promoting ethical values and respect for others.',
      'Supporting cultural awareness alongside modern education.',
    ],
  },

  {
    number: '08',
    icon: Users,
    title: 'Adult and Community Education',
    description:
      'Learning is not limited to childhood. Adults who missed educational opportunities should also have the chance to improve their knowledge, develop useful skills and participate more confidently in society.',
    details: [
      'Promoting basic literacy and continuing education.',
      'Exploring community-based learning opportunities.',
      'Encouraging practical everyday knowledge.',
      'Supporting awareness and educational activities for communities.',
    ],
  },
];


const educationValues = [
  {
    icon: Heart,
    title: 'Dignity for Every Learner',
    text:
      'We believe that every child deserves respect, encouragement and the freedom to learn without being judged by their financial circumstances.',
  },
  {
    icon: Target,
    title: 'Equal Opportunities',
    text:
      'A child’s background should not decide how far they can go. We want to encourage fair access to education and opportunities for growth.',
  },
  {
    icon: Sparkles,
    title: 'Learning with Purpose',
    text:
      'Education is not only about examinations. It is also about curiosity, creativity, independent thinking and the confidence to face life.',
  },
  {
    icon: HandHeart,
    title: 'Community Participation',
    text:
      'Parents, teachers, volunteers and communities all have an important role in creating an environment where children can thrive.',
  },
];


const learningSteps = [
  {
    number: '01',
    title: 'Understand the Need',
    text:
      'Listen to children, families and communities to understand the educational challenges they experience.',
  },
  {
    number: '02',
    title: 'Identify the Right Support',
    text:
      'Explore suitable educational assistance, learning materials, awareness activities and opportunities.',
  },
  {
    number: '03',
    title: 'Work with Communities',
    text:
      'Encourage cooperation with educators, volunteers, institutions and local organisations.',
  },
  {
    number: '04',
    title: 'Review and Improve',
    text:
      'Where programmes are implemented, review their progress, learn from feedback and work towards improving them.',
  },
];


export default function Education() {

  return (

    <main className="education-page">


      {/* ====================================================
          HERO SECTION
      ==================================================== */}

      <section className="education-hero">

        <div className="education-hero-pattern"></div>

        <div className="education-container">

          <div className="education-hero-content">

            <div className="education-breadcrumb">
              <Link to="/">Home</Link>

              <span>/</span>

              <Link to="/missions">Our Missions</Link>

              <span>/</span>

              <span>Education</span>
            </div>


            <span className="education-eyebrow">
              <span className="education-eyebrow-dot"></span>
              OUR FIRST MISSION
            </span>


            <h1>
              Education is not a privilege.
              <span> It is a foundation for life.</span>
            </h1>


            <p className="education-hero-description">
              Every child carries a world of possibilities within them.
              Sometimes, all they need is an opportunity, a little
              encouragement and someone who believes in their future.
              We want to help create those opportunities through
              accessible, inclusive and meaningful education.
            </p>


            <div className="education-hero-actions">

              <a
                href="#our-approach"
                className="education-btn education-btn-primary"
              >
                Explore Our Approach
                <ArrowRight size={18} />
              </a>

              <Link
                to="/donate"
                className="education-btn education-btn-outline"
              >
                Support Education
                <Heart size={17} />
              </Link>

            </div>


            <div className="education-hero-note">

              <BookOpen size={19} />

              <span>
                Educate a child. Empower a generation.
              </span>

            </div>

          </div>


          <div className="education-hero-decoration">

            <div className="education-decoration-circle">
              <GraduationCap size={58} />
            </div>

            <span className="education-decoration-text">
              A brighter future begins with learning.
            </span>

          </div>

        </div>

      </section>



      {/* ====================================================
          INTRODUCTION
      ==================================================== */}

      <section className="education-section education-introduction">

        <div className="education-container">

          <div className="education-intro-grid">


            <div className="education-intro-visual">

              <div className="education-image-placeholder">

                <div className="education-image-placeholder-icon">
                  <BookOpen size={45} />
                </div>

                <span>
                  THE POWER OF LEARNING
                </span>

                <h3>
                  A chance to learn can change a lifetime.
                </h3>

              </div>

              <div className="education-image-caption">

                <span className="education-caption-icon">
                  <Heart size={19} />
                </span>

                <p>
                  Every learner deserves encouragement,
                  opportunity and hope.
                </p>

              </div>

            </div>


            <div className="education-intro-content">

              <span className="education-eyebrow">
                WHY EDUCATION MATTERS
              </span>

              <h2>
                A child’s circumstances should never decide
                their future.
              </h2>

              <p>
                Education has the power to change the direction
                of a person's life. It helps children understand
                the world around them, discover their strengths,
                develop their abilities and imagine possibilities
                that may once have seemed out of reach.
              </p>

              <p>
                Yet, for many families, continuing education can
                be difficult. Financial pressure, limited access
                to learning resources, lack of guidance and
                unequal opportunities can make a child's
                educational journey challenging.
              </p>

              <p>
                We believe that talent and potential exist in
                every community. A child should not have fewer
                opportunities simply because their family has
                fewer resources.
              </p>

              <p>
                Through our Education for All mission, Nayi Soch
                Ki Nayi Udaan Foundation aims to encourage
                learning opportunities that are accessible,
                supportive and meaningful. Our intention is to
                contribute towards a society where education
                becomes a pathway to dignity, independence
                and a better future.
              </p>

              <div className="education-highlight-quote">

                <Quote size={25} />

                <p>
                  We do not see education simply as a way to
                  earn a qualification. We see it as the
                  beginning of confidence, opportunity and
                  positive change.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* ====================================================
          OUR BELIEF
      ==================================================== */}

      <section className="education-section education-belief">

        <div className="education-container">

          <div className="education-section-heading centered">

            <span className="education-eyebrow">
              WHAT WE BELIEVE
            </span>

            <h2>
              Every child deserves a fair chance to learn.
            </h2>

            <p>
              Our approach begins with a simple belief:
              meaningful education should respect every
              learner and create opportunities for everyone.
            </p>

          </div>


          <div className="education-values-grid">

            {educationValues.map((item, index) => {

              const Icon = item.icon;

              return (

                <article
                  className="education-value-card"
                  key={index}
                >

                  <div className="education-card-icon">
                    <Icon size={24} />
                  </div>

                  <span className="education-card-number">
                    0{index + 1}
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.text}
                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>



      {/* ====================================================
          EDUCATION PROGRAMMES
      ==================================================== */}

      <section className="education-section education-programmes">

        <div className="education-container">

          <div className="education-section-heading">

            <span className="education-eyebrow">
              OUR AREAS OF FOCUS
            </span>

            <h2>
              More than classrooms. More possibilities.
            </h2>

            <p>
              Education takes many forms. From a child's first
              schoolbook to practical skills that help an adult
              become self-reliant, every opportunity to learn
              has value. Our mission covers several connected
              areas of educational support.
            </p>

          </div>


          <div className="education-programme-grid">

            {educationPrograms.map((program) => {

              const Icon = program.icon;

              return (

                <article
                  className="education-programme-card"
                  key={program.number}
                >

                  <div className="education-programme-top">

                    <div className="education-programme-icon">
                      <Icon size={25} />
                    </div>

                    <span>
                      {program.number}
                    </span>

                  </div>


                  <h3>
                    {program.title}
                  </h3>


                  <p className="education-programme-description">
                    {program.description}
                  </p>


                  <div className="education-programme-divider"></div>


                  <h4>
                    What this may include
                  </h4>


                  <ul>

                    {program.details.map((detail, index) => (

                      <li key={index}>

                        <CheckCircle2 size={16} />

                        <span>
                          {detail}
                        </span>

                      </li>

                    ))}

                  </ul>

                </article>

              );

            })}

          </div>

        </div>

      </section>



      {/* ====================================================
          GIRL CHILD EDUCATION
      ==================================================== */}

      <section className="education-section education-girls">

        <div className="education-container">

          <div className="education-girls-grid">

            <div className="education-girls-content">

              <span className="education-eyebrow">
                AN IMPORTANT PRIORITY
              </span>

              <h2>
                When a girl learns, possibilities grow for
                generations.
              </h2>

              <p>
                Every girl deserves the freedom to learn,
                develop her interests and decide what she
                wants to become. Her education should not
                be limited by financial hardship, outdated
                expectations or a lack of encouragement.
              </p>

              <p>
                Educated girls are better equipped to make
                informed decisions, participate in their
                communities and pursue opportunities.
                Education can help build confidence and
                create a stronger foundation for independence.
              </p>

              <p>
                We want to encourage families and communities
                to recognise the importance of girls'
                education and support an environment in which
                girls can continue learning with dignity.
              </p>

              <div className="education-girls-points">

                <div>
                  <CheckCircle2 size={18} />
                  Equal opportunities to learn
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Encouragement to continue education
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Confidence and personal development
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Awareness about educational rights
                </div>

              </div>

            </div>


            <div className="education-girls-visual">

              <div className="education-girls-art">

                <div className="education-girls-art-icon">
                  <GraduationCap size={66} />
                </div>

                <span>
                  KNOWLEDGE
                </span>

                <h3>
                  Her dreams deserve room to grow.
                </h3>

                <p>
                  Support learning. Encourage confidence.
                  Make opportunity possible.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* ====================================================
          OUR APPROACH
      ==================================================== */}

      <section
        className="education-section education-approach"
        id="our-approach"
      >

        <div className="education-container">

          <div className="education-section-heading centered">

            <span className="education-eyebrow">
              HOW WE WANT TO WORK
            </span>

            <h2>
              Thoughtful action begins with understanding.
            </h2>

            <p>
              We believe that meaningful educational work
              should begin by understanding real needs.
              Our intended approach focuses on listening,
              planning, cooperation and responsible action.
            </p>

          </div>


          <div className="education-steps-grid">

            {learningSteps.map((step, index) => (

              <article
                className="education-step"
                key={step.number}
              >

                <div className="education-step-number">
                  {step.number}
                </div>

                {index !== learningSteps.length - 1 && (
                  <div className="education-step-line"></div>
                )}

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



      {/* ====================================================
          BEYOND SCHOOL EDUCATION
      ==================================================== */}

      <section className="education-section education-beyond">

        <div className="education-container">

          <div className="education-beyond-grid">

            <div>

              <span className="education-eyebrow">
                LEARNING THROUGHOUT LIFE
              </span>

              <h2>
                Because learning should never stop.
              </h2>

              <p>
                A strong education system should not leave
                people behind when they grow older. Children,
                young people and adults all benefit from
                opportunities to learn new things and develop
                useful abilities.
              </p>

              <p>
                Alongside school education, we want to
                encourage practical knowledge, digital
                awareness, vocational learning and
                community-based educational opportunities.
              </p>

              <p>
                These areas can help people become more
                confident in everyday life, understand
                available opportunities and work towards
                greater self-reliance.
              </p>

            </div>


            <div className="education-beyond-list">

              <div className="education-beyond-item">

                <div>
                  <Laptop size={23} />
                </div>

                <section>
                  <h3>Digital Awareness</h3>

                  <p>
                    Understanding technology and using
                    digital resources responsibly.
                  </p>
                </section>

              </div>


              <div className="education-beyond-item">

                <div>
                  <BriefcaseBusiness size={23} />
                </div>

                <section>
                  <h3>Practical Skills</h3>

                  <p>
                    Exploring vocational knowledge,
                    communication and workplace skills.
                  </p>
                </section>

              </div>


              <div className="education-beyond-item">

                <div>
                  <BookMarked size={23} />
                </div>

                <section>
                  <h3>Reading and Knowledge</h3>

                  <p>
                    Encouraging curiosity, reading habits
                    and lifelong learning.
                  </p>
                </section>

              </div>


              <div className="education-beyond-item">

                <div>
                  <Globe size={23} />
                </div>

                <section>
                  <h3>Community Learning</h3>

                  <p>
                    Creating awareness and opportunities
                    through community participation.
                  </p>
                </section>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* ====================================================
          WHY COMMUNITY SUPPORT MATTERS
      ==================================================== */}

      <section className="education-section education-community">

        <div className="education-container">

          <div className="education-community-box">

            <div className="education-community-icon">
              <HeartHandshake size={45} />
            </div>


            <div className="education-community-content">

              <span className="education-eyebrow">
                EDUCATION IS A SHARED RESPONSIBILITY
              </span>

              <h2>
                A community can help a child believe in
                a bigger future.
              </h2>

              <p>
                Parents, teachers, volunteers, institutions
                and supporters all have something valuable
                to contribute to a child's learning journey.
                Sometimes it is a book, sometimes it is
                guidance, and sometimes it is simply the
                encouragement to keep going.
              </p>

              <p>
                We hope to bring people together around a
                shared purpose: helping make educational
                opportunities more accessible and creating
                a supportive environment for learners.
              </p>


              <div className="education-community-actions">

                <Link
                  to="/get-involved"
                  className="education-btn education-btn-primary"
                >
                  Become a Volunteer
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="education-text-link"
                >
                  Discuss a Partnership
                  <ArrowRight size={17} />
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* ====================================================
          TRANSPARENCY AND HONESTY
      ==================================================== */}

      <section className="education-section education-honesty">

        <div className="education-container">

          <div className="education-honesty-content">

            <div className="education-honesty-icon">
              <Heart size={25} />
            </div>

            <div>

              <span className="education-eyebrow">
                OUR COMMITMENT TO HONESTY
              </span>

              <h2>
                Good intentions deserve responsible action.
              </h2>

              <p>
                Nayi Soch Ki Nayi Udaan Foundation is
                developing its charitable initiatives with
                education as one of its central areas of
                focus. The programmes described on this page
                represent our mission, objectives and
                intended areas of work.
              </p>

              <p>
                We do not present planned activities as
                completed projects. As initiatives develop,
                we aim to share verified information about
                their progress, activities and outcomes.
                We believe that supporters deserve clear
                communication and responsible use of
                contributions.
              </p>

              <Link
                to="/transparency"
                className="education-text-link"
              >
                Learn about our transparency commitments
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </div>

      </section>



      {/* ====================================================
          FINAL CALL TO ACTION
      ==================================================== */}

      <section className="education-final-cta">

        <div className="education-container">

          <div className="education-final-cta-content">

            <span className="education-eyebrow">
              BE PART OF A BETTER TOMORROW
            </span>

            <h2>
              Every opportunity to learn can open
              a new door.
            </h2>

            <p>
              Help us work towards a future where children
              and communities have more opportunities to
              learn, grow and build lives filled with
              possibility.
            </p>


            <div className="education-final-actions">

              <Link
                to="/donate"
                className="education-btn education-btn-light"
              >
                <Heart size={18} />
                Support Our Mission
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/get-involved"
                className="education-btn education-btn-transparent"
              >
                Get Involved
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </div>

      </section>


    </main>

  );

}
