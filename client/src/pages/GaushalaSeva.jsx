
import React from 'react';
import {
  Heart,
  Leaf,
  Droplets,
  Stethoscope,
  ShieldCheck,
  Sun,
  Users,
  Sprout,
  Home,
  HandHeart,
  ArrowRight,
  CheckCircle2,
  PawPrint,
  Utensils,
} from 'lucide-react';

import './GaushalaSeva.css';

const careAreas = [
  {
    icon: <Utensils />,
    title: 'Nutritious Food and Fodder',
    text: 'Food is more than a daily requirement; it is the foundation of an animal’s health. A responsible Gaushala should arrange suitable fodder, balanced feed and regular feeding routines according to each animal’s age, health and needs.',
  },
  {
    icon: <Droplets />,
    title: 'Clean Drinking Water',
    text: 'Every animal should have access to fresh, clean drinking water throughout the day. Water containers and feeding areas should be cleaned regularly so that basic care never becomes a source of illness.',
  },
  {
    icon: <Home />,
    title: 'Safe Shelter',
    text: 'A safe shelter protects animals from extreme heat, cold, rain and unsafe surroundings. Spacious resting areas, proper ventilation, shade and suitable flooring help create an environment where animals can feel secure.',
  },
  {
    icon: <Stethoscope />,
    title: 'Veterinary Care',
    text: 'Animals need attention when they are unwell, injured, weak or growing older. Veterinary guidance, timely treatment, vaccinations where advised by a veterinarian, and health monitoring are essential parts of responsible animal care.',
  },
  {
    icon: <ShieldCheck />,
    title: 'Cleanliness and Hygiene',
    text: 'Clean living spaces help protect animals from infections and discomfort. Regular cleaning of sheds, safe waste management, dry resting areas and hygienic feeding arrangements should be part of everyday Gaushala management.',
  },
  {
    icon: <Heart />,
    title: 'Kindness and Daily Attention',
    text: 'Care is not limited to food and shelter. Gentle handling, patience and attention to changes in behaviour help animals feel safe. Every animal deserves to be treated with dignity, not as a burden or an object.',
  },
];

const principles = [
  'Treat every animal with patience, dignity and compassion.',
  'Provide food, clean water, shelter and suitable resting space.',
  'Seek qualified veterinary help when an animal needs medical attention.',
  'Maintain clean surroundings and responsible waste management.',
  'Keep appropriate records of animal care, health and expenditure.',
  'Use donations responsibly and communicate honestly with supporters.',
];

function CareCard({ icon, title, text }) {
  return (
    <article className="gs-care-card">
      <div className="gs-care-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default function GaushalaSeva() {
  return (
    <main className="gaushala-page">

      {/* HERO SECTION */}
      <section className="gs-hero">
        <div className="gs-hero-decoration gs-decoration-one" />
        <div className="gs-hero-decoration gs-decoration-two" />

        <div className="gs-container gs-hero-grid">
          <div className="gs-hero-content">
            <span className="gs-eyebrow">
              <Leaf size={15} />
              COMPASSION FOR EVERY LIFE
            </span>

            <h1>
              Gaushala Seva.
              <span>Care that comes from the heart.</span>
            </h1>

            <p className="gs-hero-description">
              A cow is not simply an animal to be sheltered. It is a living
              being that depends on kindness, patience, nourishment and
              protection. Through our commitment to Gaushala Seva, we
              believe that caring for animals is an expression of our
              responsibility towards all life.
            </p>

            <div className="gs-hero-actions">
              <a href="#our-approach" className="gs-primary-button">
                Discover Our Approach
                <ArrowRight size={17} />
              </a>

              <a href="#support-gaushala" className="gs-text-button">
                Support Animal Care
              </a>
            </div>

            <div className="gs-hero-note">
              <Heart size={17} />
              <span>
                Every life deserves kindness. Every act of care matters.
              </span>
            </div>
          </div>

          <div className="gs-hero-art" aria-label="Gaushala care illustration">
            <div className="gs-art-circle gs-art-circle-back" />
            <div className="gs-art-circle gs-art-circle-front" />

            <div className="gs-art-main">
              <div className="gs-art-leaf">
                <Leaf size={34} />
              </div>
              <div className="gs-cow-symbol">
                🐄
              </div>
              <div className="gs-art-caption">
                <span>SEVA</span>
                <strong>Compassion in action</strong>
                <small>Respect • Care • Protection</small>
              </div>
            </div>

            <div className="gs-floating-card gs-floating-top">
              <Heart size={19} />
              <span>Care with kindness</span>
            </div>

            <div className="gs-floating-card gs-floating-bottom">
              <Sprout size={20} />
              <span>A responsibility for life</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="gs-section gs-intro-section" id="our-approach">
        <div className="gs-container gs-intro-grid">
          <div>
            <span className="gs-eyebrow">THE MEANING OF SEVA</span>
            <h2>
              A place of care, not just a place of shelter.
            </h2>
          </div>

          <div className="gs-intro-copy">
            <p>
              The word <strong>Seva</strong> means selfless service. In the
              context of a Gaushala, it means accepting the responsibility
              to care for animals with consistency, sensitivity and respect.
              It is not only about providing a roof over their heads. It is
              about making sure that they are fed, hydrated, protected,
              observed and treated whenever they need help.
            </p>

            <p>
              Some animals may be old. Some may be weak, injured or in need
              of special attention. Others may simply need a safe and
              peaceful place to live. Their needs may be different, but
              their right to compassionate care is the same.
            </p>

            <p>
              At Nayi Soch Ki Nayi Udaan Foundation, Gaushala Seva is an
              important expression of our belief that kindness should
              extend beyond human beings. We aim to encourage responsible
              animal care and build awareness that protecting animals is a
              shared social responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* CARE AREAS */}
      <section className="gs-section gs-care-section">
        <div className="gs-container">
          <div className="gs-section-heading">
            <span className="gs-eyebrow">WHAT GOOD CARE SHOULD INCLUDE</span>
            <h2>Small acts of care make a meaningful difference.</h2>
            <p>
              A well-managed Gaushala depends on everyday attention.
              From a clean bowl of water to timely medical care, each
              responsibility contributes to an animal’s comfort and well-being.
            </p>
          </div>

          <div className="gs-care-grid">
            {careAreas.map((item) => (
              <CareCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* HUMAN STORY */}
      <section className="gs-story-section">
        <div className="gs-container gs-story-grid">
          <div className="gs-story-visual">
            <div className="gs-story-visual-inner">
              <span className="gs-story-symbol">♥</span>
              <span className="gs-story-small">A SIMPLE THOUGHT</span>
              <strong>
                Compassion is not measured by words.
                It is shown through everyday care.
              </strong>
              <span className="gs-story-line" />
              <small>Nayi Soch Ki Nayi Udaan Foundation</small>
            </div>
          </div>

          <div className="gs-story-copy">
            <span className="gs-eyebrow">BEYOND FOOD AND SHELTER</span>
            <h2>
              Because every animal has a story.
            </h2>

            <p>
              Imagine an old cow that needs a comfortable place to rest.
              Imagine an animal that has gone without proper food or water.
              Imagine one that is frightened, unwell or unable to protect
              itself. In such moments, compassion must become action.
            </p>

            <p>
              Animal welfare asks us to notice the needs that are easy to
              overlook. It asks us to be patient with animals that cannot
              explain their discomfort in words. Their condition, behaviour
              and health require careful observation and a willingness to
              seek help when it is needed.
            </p>

            <p>
              We believe that a Gaushala should be guided by this spirit:
              not merely keeping animals in one place, but making their
              everyday lives safer, healthier and more comfortable.
            </p>

            <div className="gs-story-highlight">
              <Heart size={21} />
              <p>
                True Seva begins when we recognise that another living
                being’s comfort and safety matter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="gs-section gs-approach-section">
        <div className="gs-container">
          <div className="gs-section-heading centered">
            <span className="gs-eyebrow">OUR APPROACH</span>
            <h2>Responsible care, guided by compassion.</h2>
            <p>
              We want our approach to Gaushala Seva to be thoughtful,
              transparent and grounded in the actual needs of animals.
            </p>
          </div>

          <div className="gs-principles-grid">
            {principles.map((principle, index) => (
              <div className="gs-principle" key={principle}>
                <span className="gs-principle-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <CheckCircle2 size={20} />
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="gs-community-section">
        <div className="gs-container gs-community-grid">
          <div>
            <span className="gs-eyebrow">A SHARED RESPONSIBILITY</span>
            <h2>Animal welfare grows stronger when a community comes together.</h2>
          </div>

          <div className="gs-community-copy">
            <p>
              A compassionate society is built through participation.
              People can contribute by spreading awareness, supporting
              responsible animal-care initiatives, helping with appropriate
              supplies or volunteering their time where it is safe and
              suitable to do so.
            </p>

            <p>
              We welcome people who believe that animals deserve care and
              protection. Every contribution should be made responsibly,
              with respect for the animals and the people looking after them.
            </p>

            <a href="/get-involved" className="gs-primary-button">
              Become a Volunteer
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* DONATION / SUPPORT */}
      <section className="gs-support-section" id="support-gaushala">
        <div className="gs-container">
          <div className="gs-support-card">
            <div className="gs-support-icon">
              <HandHeart size={34} />
            </div>

            <span className="gs-eyebrow">SUPPORT WITH PURPOSE</span>

            <h2>
              Your kindness can help make animal care a shared priority.
            </h2>

            <p>
              Support for Gaushala Seva can help strengthen responsible
              animal-welfare work. Depending on verified needs and
              applicable arrangements, contributions may support fodder,
              clean water, shelter maintenance, veterinary attention and
              essential care supplies.
            </p>

            <p className="gs-support-note">
              Donations should be used for their stated charitable purpose
              and recorded transparently. Please review the Foundation’s
              donation and transparency information before contributing.
            </p>

            <div className="gs-support-actions">
              <a href="/donate" className="gs-primary-button">
                Donate to Support Seva
                <Heart size={17} />
              </a>

              <a href="/transparency" className="gs-text-button">
                View Transparency
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="gs-closing-section">
        <div className="gs-container">
          <PawPrint size={30} />
          <h2>
            A kinder world begins with how we treat the lives around us.
          </h2>
          <p>
            Let us build a culture where compassion is practised every day
            and the well-being of every living being is treated with respect.
          </p>
          <span>Nayi Soch Ki Nayi Udaan Foundation</span>
          <small>A New Thought. A Better Tomorrow.</small>
        </div>
      </section>

    </main>
  );
}
