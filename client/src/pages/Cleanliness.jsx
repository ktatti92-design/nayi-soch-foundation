
import React from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Leaf,
  Heart,
  Users,
  Recycle,
  Sprout,
  ShieldCheck,
  Waves,
  BookOpen,
  HandHeart,
  Trash2,
  TreePine,
  CheckCircle2,
} from 'lucide-react';

import './Cleanliness.css';


const riverImages = {
  ganga:
    'https://www.jagranimages.com/images/newimg/07032021/07_03_2021-cleaning_vns_21437037.jpg',

  yamuna:
    'https://akm-img-a-in.tosshub.com/indiatoday/images/story/202411/yamuna-toxic-foam-27255719-16x9.jpg?VersionId=aWqdAQhk_uHXDSmJxwRv8nIApW8J4Z8d&size=690%3A388',
};


const proposedActivities = [
  {
    icon: Trash2,
    title: 'Riverbank Cleanliness Drives',
    text:
      'We aim to encourage organised cleanliness activities along selected riverbanks and nearby public spaces. With volunteers, local communities and responsible partners, these activities may include collecting litter, removing scattered plastic waste and helping keep public surroundings cleaner.',
  },
  {
    icon: Recycle,
    title: 'Plastic Reduction and Waste Awareness',
    text:
      'Plastic bags, wrappers and disposable materials can travel from streets and drains into rivers. We want to encourage practical alternatives, responsible disposal, waste segregation and recycling habits that people can follow in their everyday lives.',
  },
  {
    icon: Users,
    title: 'Community Participation',
    text:
      'A river cannot be protected by one organisation alone. We hope to bring together residents, students, local groups, volunteers and responsible institutions so that river conservation becomes a shared community responsibility.',
  },
  {
    icon: BookOpen,
    title: 'Environmental Education',
    text:
      'We plan to promote awareness sessions, school and community discussions, educational materials and campaigns that explain how pollution affects water, wildlife, public health and the lives of people who depend on rivers.',
  },
  {
    icon: Sprout,
    title: 'Green Surroundings and Plantation',
    text:
      'Where appropriate and supported by local guidance, we aim to encourage native plantation and care for green spaces near river corridors. Healthy surroundings can support biodiversity, improve local environments and strengthen public connection with nature.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible Partnerships',
    text:
      'River restoration requires technical knowledge, permissions and coordination. We intend to work with relevant local authorities, environmental organisations and experienced groups wherever suitable, rather than undertaking activities beyond our capacity.',
  },
];


const principles = [
  {
    icon: Heart,
    title: 'Respect for Nature',
    text:
      'We believe rivers are living natural systems, not places for dumping what we no longer need. Respect begins with the choices we make every day.',
  },
  {
    icon: Users,
    title: 'People Working Together',
    text:
      'Lasting cleanliness grows when residents, visitors, students and institutions take shared responsibility for their surroundings.',
  },
  {
    icon: Recycle,
    title: 'Prevention Before Cleanup',
    text:
      'Collecting waste matters, but preventing it from reaching drains and rivers is equally important. Better habits can reduce pollution at its source.',
  },
  {
    icon: ShieldCheck,
    title: 'Honesty and Accountability',
    text:
      'We will communicate our activities truthfully, respect local permissions and share verified updates when programmes are implemented.',
  },
];


function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="clean-section-heading">
      <span className="clean-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}


export default function Cleanliness() {

  return (

    <main className="cleanliness-page">


      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="clean-hero">

        <div className="clean-hero-overlay"></div>

        <div className="clean-container clean-hero-content">

          <span className="clean-eyebrow clean-hero-eyebrow">
            OUR ENVIRONMENTAL MISSION
          </span>

          <h1>
            Let Our Rivers
            <br />
            <span>Flow with Life.</span>
          </h1>

          <p className="clean-hero-description">
            The Ganga and Yamuna are more than rivers.
            They are part of our environment, our communities
            and our shared heritage. Protecting them begins
            with awareness, responsibility and action.
          </p>

          <div className="clean-hero-actions">

            <a
              href="#our-approach"
              className="clean-primary-button"
            >
              Explore Our Mission
              <ArrowUpRight size={18} />
            </a>

            <Link
              to="/get-involved"
              className="clean-secondary-button"
            >
              Become a Volunteer
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="clean-hero-note">
            <span className="clean-note-dot"></span>
            A planned initiative of Nayi Soch Ki Nayi Udaan Foundation
          </div>

        </div>

        <div className="clean-hero-bottom">
          <span>PROTECT WATER</span>
          <span>RESPECT NATURE</span>
          <span>INSPIRE CHANGE</span>
        </div>

      </section>



      {/* =====================================
          INTRODUCTION
      ====================================== */}

      <section className="clean-introduction">

        <div className="clean-container clean-intro-grid">

          <div className="clean-intro-heading">

            <span className="clean-eyebrow">
              WHY THIS MATTERS
            </span>

            <h2>
              A river's health is connected to
              <span> all our lives.</span>
            </h2>

          </div>

          <div className="clean-intro-copy">

            <p>
              Rivers give life to the land around them. They
              support people, agriculture, wildlife, plants and
              countless everyday activities. For generations,
              communities have lived alongside rivers, drawn
              water from their surroundings and built traditions
              around them.
            </p>

            <p>
              Yet the health of a river can be affected by
              untreated wastewater, plastic waste, careless
              disposal of garbage, polluted drains and activities
              that damage its natural surroundings. These
              challenges cannot be solved by occasional cleaning
              alone. They require awareness, responsible
              infrastructure, community participation and
              consistent care.
            </p>

            <p>
              At Nayi Soch Ki Nayi Udaan Foundation, we want to
              contribute to this larger responsibility through
              environmental awareness, cleanliness initiatives
              and meaningful cooperation with communities and
              appropriate organisations.
            </p>

          </div>

        </div>

      </section>



      {/* =====================================
          GANGA SECTION
      ====================================== */}

      <section className="clean-river-section clean-ganga-section">

        <div className="clean-container clean-river-grid">

          <div className="clean-river-image-wrap">

            <img
              src={riverImages.ganga}
              alt="Volunteers participating in a cleanliness activity beside the Ganga"
              className="clean-river-image"
              loading="lazy"
            />

            <div className="clean-image-caption">
              <Droplets size={17} />
              Caring for our rivers begins with caring for their surroundings.
            </div>

          </div>

          <div className="clean-river-content">

            <span className="clean-eyebrow">
              RIVER ONE
            </span>

            <h2>
              The Ganga:
              <br />
              <span>A lifeline worth protecting.</span>
            </h2>

            <p>
              The Ganga holds a special place in the lives of
              millions of people. It flows through diverse
              landscapes, supports communities and sustains
              important ecological systems. Its cultural,
              environmental and social importance makes its
              protection a responsibility that belongs to all
              of us.
            </p>

            <p>
              Keeping the Ganga clean is not limited to removing
              visible waste from a ghat or riverbank. It also
              means reducing the amount of rubbish that reaches
              drains, encouraging responsible disposal of
              materials, protecting nearby green spaces and
              helping communities understand the consequences
              of pollution.
            </p>

            <p>
              Our proposed approach is to support awareness,
              responsible community participation and suitable
              cleanliness activities in coordination with
              relevant local bodies and experienced partners.
              We recognise that large-scale river rejuvenation
              requires technical solutions and sustained public
              effort.
            </p>

            <div className="clean-highlight">
              <Leaf size={22} />
              <p>
                A cleaner Ganga begins not only at the riverbank,
                but also in our homes, streets, markets and daily
                choices.
              </p>
            </div>

          </div>

        </div>

      </section>



      {/* =====================================
          YAMUNA SECTION
      ====================================== */}

      <section className="clean-river-section clean-yamuna-section">

        <div className="clean-container clean-river-grid clean-yamuna-grid">

          <div className="clean-river-content">

            <span className="clean-eyebrow">
              RIVER TWO
            </span>

            <h2>
              The Yamuna:
              <br />
              <span>Our shared responsibility.</span>
            </h2>

            <p>
              The Yamuna is deeply connected with the natural
              and cultural life of northern India. It passes
              through cities, towns, agricultural areas and
              communities whose daily lives are closely linked
              with the river and its surrounding environment.
            </p>

            <p>
              Like many rivers, the Yamuna faces serious
              environmental pressures in some stretches.
              Wastewater, solid waste, plastic litter and
              pollution entering through drains can affect
              water quality and the ecosystems that depend
              on the river.
            </p>

            <p>
              We believe that meaningful improvement requires
              more than temporary action. It calls for better
              public awareness, responsible waste management,
              effective wastewater treatment, protection of
              natural habitats and cooperation between citizens
              and public institutions.
            </p>

            <div className="clean-highlight">
              <Waves size={22} />
              <p>
                Every responsible action that prevents waste
                from entering a drain or waterway is a step
                towards a healthier environment.
              </p>
            </div>

          </div>


          <div className="clean-river-image-wrap">

            <img
              src={riverImages.yamuna}
              alt="Environmental cleanup and pollution awareness near the Yamuna"
              className="clean-river-image"
              loading="lazy"
            />

            <div className="clean-image-caption">
              <Droplets size={17} />
              Protecting the Yamuna needs long-term attention and cooperation.
            </div>

          </div>

        </div>

      </section>



      {/* =====================================
          OUR APPROACH
      ====================================== */}

      <section
        className="clean-approach-section"
        id="our-approach"
      >

        <div className="clean-container">

          <SectionHeading
            eyebrow="OUR PROPOSED APPROACH"
            title="Small actions. Shared responsibility. Lasting change."
            description="We want to build an approach that is practical, community-focused and respectful of the complexity of river conservation. These are the areas in which the Foundation aims to contribute as programmes are developed."
          />


          <div className="clean-activity-grid">

            {proposedActivities.map((activity, index) => {

              const Icon = activity.icon;

              return (

                <article
                  className="clean-activity-card"
                  key={activity.title}
                >

                  <div className="clean-activity-top">

                    <span className="clean-activity-number">
                      0{index + 1}
                    </span>

                    <div className="clean-activity-icon">
                      <Icon size={23} />
                    </div>

                  </div>

                  <h3>
                    {activity.title}
                  </h3>

                  <p>
                    {activity.text}
                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>



      {/* =====================================
          WHY COMMUNITY MATTERS
      ====================================== */}

      <section className="clean-community-section">

        <div className="clean-container clean-community-grid">

          <div className="clean-community-content">

            <span className="clean-eyebrow">
              PEOPLE MAKE THE DIFFERENCE
            </span>

            <h2>
              River protection is
              <span> everyone's responsibility.</span>
            </h2>

            <p>
              A clean river is not created by one campaign,
              one organisation or one day of effort. It is
              supported by thousands of everyday decisions:
              using less disposable plastic, putting waste in
              the right place, keeping drains clear, respecting
              public spaces and teaching children to care for
              nature.
            </p>

            <p>
              We want to encourage people to see themselves
              as part of the solution. Students can learn and
              spread awareness. Families can practise
              responsible waste disposal. Local communities
              can identify cleanliness concerns. Volunteers
              can support suitable activities when they are
              organised safely and with the necessary
              permissions.
            </p>

            <p>
              When people understand why a river matters,
              protecting it becomes more than a campaign.
              It becomes a shared habit and a responsibility
              carried forward from one generation to another.
            </p>

            <Link
              to="/get-involved"
              className="clean-text-link"
            >
              Join our community
              <ArrowUpRight size={17} />
            </Link>

          </div>


          <div className="clean-principles-list">

            {principles.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  className="clean-principle"
                  key={item.title}
                >

                  <div className="clean-principle-icon">
                    <Icon size={21} />
                  </div>

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.text}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </section>



      {/* =====================================
          HOW WE HOPE TO WORK
      ====================================== */}

      <section className="clean-process-section">

        <div className="clean-container">

          <SectionHeading
            eyebrow="A RESPONSIBLE WAY FORWARD"
            title="From awareness to meaningful action."
            description="We intend to develop river-related initiatives carefully, with realistic planning, community involvement and respect for applicable rules and permissions."
          />


          <div className="clean-process-grid">

            <div className="clean-process-step">

              <span>01</span>

              <h3>Understand the Need</h3>

              <p>
                Learn about local environmental concerns,
                understand the area and identify where
                community awareness or support may be useful.
              </p>

            </div>


            <div className="clean-process-step">

              <span>02</span>

              <h3>Build Cooperation</h3>

              <p>
                Connect with residents, responsible
                organisations, local authorities and
                experienced environmental groups.
              </p>

            </div>


            <div className="clean-process-step">

              <span>03</span>

              <h3>Plan Responsibly</h3>

              <p>
                Identify suitable activities, permissions,
                safety arrangements, waste collection and
                disposal responsibilities before implementation.
              </p>

            </div>


            <div className="clean-process-step">

              <span>04</span>

              <h3>Share Verified Updates</h3>

              <p>
                When activities take place, document them
                honestly through photographs, descriptions
                and relevant records.
              </p>

            </div>

          </div>

        </div>

      </section>



      {/* =====================================
          HONESTY AND TRANSPARENCY
      ====================================== */}

      <section className="clean-transparency-section">

        <div className="clean-container clean-transparency-inner">

          <div className="clean-transparency-icon">
            <CheckCircle2 size={29} />
          </div>

          <div>

            <span className="clean-eyebrow">
              OUR COMMITMENT TO HONESTY
            </span>

            <h2>
              A mission in development. A responsibility we take seriously.
            </h2>

            <p>
              Nayi Soch Ki Nayi Udaan Foundation is developing
              its environmental initiatives. The river-cleanliness
              activities described on this page represent our
              intended areas of work. We are not presenting them
              as completed projects or claiming measured
              environmental results. As programmes are approved
              and implemented, we aim to share genuine updates
              and supporting information on this website.
            </p>

          </div>

        </div>

      </section>



      {/* =====================================
          FINAL CALL TO ACTION
      ====================================== */}

      <section className="clean-cta-section">

        <div className="clean-cta-decoration clean-cta-decoration-one"></div>
        <div className="clean-cta-decoration clean-cta-decoration-two"></div>

        <div className="clean-container clean-cta-content">

          <span className="clean-eyebrow">
            BE PART OF THE CHANGE
          </span>

          <h2>
            A cleaner tomorrow
            <br />
            begins with what we do today.
          </h2>

          <p>
            Whether you share awareness, volunteer your time,
            support responsible initiatives or help others
            understand the importance of clean rivers, your
            participation can help build a culture of care.
          </p>

          <div className="clean-cta-actions">

            <Link
              to="/get-involved"
              className="clean-primary-button clean-cta-button"
            >
              Get Involved
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/donate"
              className="clean-secondary-button clean-cta-secondary"
            >
              <Heart size={17} />
              Support Our Mission
            </Link>

          </div>

          <p className="clean-cta-tagline">
            A New Thought. A Better Tomorrow.
          </p>

        </div>

      </section>


    </main>

  );

}
