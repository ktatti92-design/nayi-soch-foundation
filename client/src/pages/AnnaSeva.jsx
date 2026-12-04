
import React from 'react';

import {
  Heart,
  Utensils,
  HandHeart,
  Users,
  Leaf,
  ShieldCheck,
  Clock,
  BookOpen,
  Sprout,
  ArrowRight,
  CheckCircle2,
  Soup,
  Wheat,
  HelpingHand,
  HeartHandshake,
  Smile,
  Droplets,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './AnnaSeva.css';

export default function AnnaSeva() {

  const serviceAreas = [
    {
      icon: <Soup />,
      title: 'Nutritious Meals',
      description:
        'Food should do more than fill an empty stomach. Our vision is to support access to wholesome, balanced and freshly prepared meals that help people maintain their health, strength and dignity.'
    },
    {
      icon: <Users />,
      title: 'Support for Families',
      description:
        'Families experiencing financial hardship may have to make difficult choices between food and other essential needs. Anna Seva aims to support vulnerable households with compassion and respect.'
    },
    {
      icon: <Heart />,
      title: 'Care for the Elderly',
      description:
        'Older people living alone or facing financial difficulties deserve to feel remembered and supported. We hope to create opportunities to extend food assistance to senior citizens in need.'
    },
    {
      icon: <BookOpen />,
      title: 'Support for Children',
      description:
        'A hungry child may struggle to concentrate, learn and participate. We believe that access to nutritious food can support a child’s well-being and create a better environment for learning.'
    },
    {
      icon: <HandHeart />,
      title: 'Community Food Service',
      description:
        'Community-based food distribution can bring neighbours together and make assistance more accessible to people who need it.'
    },
    {
      icon: <Leaf />,
      title: 'Responsible Food Practices',
      description:
        'We believe food should be treated with respect. Our approach encourages careful planning, responsible distribution, hygiene and avoiding unnecessary food waste.'
    }
  ];

  const principles = [
    'Every person deserves access to food and should be treated with dignity.',
    'Food assistance should be offered without discrimination.',
    'Meals should be prepared and handled with proper hygiene.',
    'Available resources should be used responsibly and transparently.',
    'The needs of children, older people and vulnerable families deserve attention.',
    'Volunteers and community members should work together with kindness.'
  ];

  const steps = [
    {
      number: '01',
      title: 'Understand Community Needs',
      description:
        'The first step is to understand where food assistance may be needed, listen to local communities and identify people facing genuine hardship.'
    },
    {
      number: '02',
      title: 'Plan Food Assistance',
      description:
        'Food requirements, available resources, meal preparation, distribution arrangements and hygiene standards should be considered before organising a programme.'
    },
    {
      number: '03',
      title: 'Prepare with Care',
      description:
        'Meals should be prepared and handled responsibly, with attention to cleanliness, safe storage, freshness and the needs of the people being served.'
    },
    {
      number: '04',
      title: 'Serve with Dignity',
      description:
        'Food distribution should be organised in a respectful and orderly manner. No one should feel embarrassed or less valued for receiving assistance.'
    },
    {
      number: '05',
      title: 'Maintain Transparency',
      description:
        'Donations, food purchases and programme expenses should be documented properly so that supporters can understand how available resources are used.'
    }
  ];

  return (

    <main className="anna-page">

      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="anna-hero">

        <div className="anna-container anna-hero-grid">

          <div className="anna-hero-content">

            <span className="anna-eyebrow">
              A MEAL CAN MAKE A DIFFERENCE
            </span>

            <h1>
              Anna Seva.
              <span>
                A Little Food. A Lot of Hope.
              </span>
            </h1>

            <p className="anna-hero-description">
              Food is one of life's most basic needs. Yet for many
              people, arranging even one proper meal every day can
              be a struggle. A child going to school hungry, an
              elderly person living alone, or a family facing
              financial hardship reminds us that access to food
              should never be taken for granted.
            </p>

            <p className="anna-hero-description">
              Through Anna Seva, Nayi Soch Ki Nayi Udaan Foundation
              aims to promote kindness, community participation and
              responsible food assistance for people who need
              support.
            </p>

            <div className="anna-hero-actions">

              <Link
                to="/donate"
                className="anna-primary-button"
              >
                <Heart size={18} />
                Support Anna Seva
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/get-involved"
                className="anna-text-button"
              >
                Become a Volunteer
                <ArrowRight size={16} />
              </Link>

            </div>

            <div className="anna-hero-note">
              <HeartHandshake size={19} />
              <span>
                Serving humanity begins with caring for one another.
              </span>
            </div>

          </div>


          {/* HERO VISUAL */}

          <div className="anna-hero-visual">

            <div className="anna-hero-image">

              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
                alt="A wholesome meal prepared with care"
              />

              <div className="anna-image-caption">
                <Soup size={25} />

                <div>
                  <strong>Food with dignity</strong>
                  <span>Care, compassion and humanity</span>
                </div>
              </div>

            </div>

            <div className="anna-floating-note">
              <Heart size={19} />
              <span>Every meal matters</span>
            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          INTRODUCTION
      ================================================= */}

      <section className="anna-section anna-intro">

        <div className="anna-container anna-intro-grid">

          <div className="anna-intro-heading">

            <span className="anna-eyebrow">
              THE MEANING OF ANNA SEVA
            </span>

            <h2>
              Serving food is an act of humanity.
            </h2>

          </div>

          <div className="anna-intro-content">

            <p>
              In Indian tradition, <strong>Anna Seva</strong> carries
              a beautiful message: serving food is a meaningful
              expression of compassion and care. Food brings people
              together. It gives strength to the body, comfort to
              the mind and hope to people going through difficult
              times.
            </p>

            <p>
              A meal may appear to be a small thing to someone who
              has enough to eat every day. But to a person who does
              not know where the next meal will come from, that same
              meal can mean relief, reassurance and the feeling that
              someone cares.
            </p>

            <p>
              We believe that helping someone with food should never
              be about showing generosity or seeking recognition.
              It should be about recognising another person's needs
              and responding with kindness, without making them feel
              inferior or dependent.
            </p>

            <p>
              This is the spirit behind the Foundation's Anna Seva
              mission: to encourage a society where people look
              beyond their own circumstances and take responsibility
              for the well-being of others.
            </p>

          </div>

        </div>

      </section>


      {/* =================================================
          WHY FOOD MATTERS
      ================================================= */}

      <section className="anna-section anna-why-section">

        <div className="anna-container">

          <div className="anna-section-heading">

            <span className="anna-eyebrow">
              WHY THIS MISSION MATTERS
            </span>

            <h2>
              No one should have to face hunger alone.
            </h2>

            <p>
              Hunger is not always visible. Behind many closed doors,
              people quietly manage food shortages, financial
              difficulties and uncertainty about their next meal.
              Recognising these challenges is the first step towards
              building a more caring community.
            </p>

          </div>


          <div className="anna-story-grid">

            <div className="anna-story-image">

              <img
                src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh food and ingredients arranged for a meal"
              />

            </div>

            <div className="anna-story-copy">

              <h3>
                Behind every meal is a human story.
              </h3>

              <p>
                A daily meal is something many people prepare
                without thinking twice. But for a family struggling
                to meet its expenses, the cost of food can become
                another source of worry.
              </p>

              <p>
                Some children may attend school without having eaten
                properly. Some older people may live alone without
                anyone to help arrange their meals. Some workers may
                spend long hours earning a living while struggling
                to afford nutritious food.
              </p>

              <p>
                These situations deserve more than sympathy. They
                deserve thoughtful, practical and respectful action.
              </p>

              <div className="anna-quote">
                <Heart size={22} />

                <p>
                  A meal shared with kindness can remind someone
                  that they are not forgotten.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          OUR SERVICE AREAS
      ================================================= */}

      <section className="anna-section anna-services-section">

        <div className="anna-container">

          <div className="anna-section-heading centered">

            <span className="anna-eyebrow">
              OUR VISION FOR ANNA SEVA
            </span>

            <h2>
              Care that reaches beyond a plate of food.
            </h2>

            <p>
              Our proposed approach to Anna Seva focuses on people,
              their circumstances and the importance of serving
              food with dignity. These are the areas we hope to
              develop through responsible community programmes.
            </p>

          </div>


          <div className="anna-services-grid">

            {serviceAreas.map((item, index) => (

              <article
                className="anna-service-card"
                key={index}
              >

                <div className="anna-service-icon">
                  {item.icon}
                </div>

                <span className="anna-card-number">
                  0{index + 1}
                </span>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =================================================
          OUR PROPOSED APPROACH
      ================================================= */}

      <section className="anna-section anna-approach-section">

        <div className="anna-container anna-approach-grid">

          <div className="anna-approach-heading">

            <span className="anna-eyebrow">
              HOW WE HOPE TO SERVE
            </span>

            <h2>
              Thoughtful service. Responsible action.
            </h2>

            <p>
              Meaningful food assistance requires planning,
              organisation and sensitivity. We want every future
              Anna Seva activity to be guided by the simple idea
              that the people receiving support deserve the same
              respect and consideration as anyone else.
            </p>

            <div className="anna-approach-image">

              <img
                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85"
                alt="Food being prepared in a kitchen"
              />

            </div>

          </div>


          <div className="anna-steps">

            {steps.map((step) => (

              <div
                className="anna-step"
                key={step.number}
              >

                <div className="anna-step-number">
                  {step.number}
                </div>

                <div className="anna-step-content">

                  <h3>
                    {step.title}
                  </h3>

                  <p>
                    {step.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =================================================
          FOOD SAFETY AND DIGNITY
      ================================================= */}

      <section className="anna-section anna-values-section">

        <div className="anna-container">

          <div className="anna-section-heading centered">

            <span className="anna-eyebrow">
              THE VALUES BEHIND OUR SERVICE
            </span>

            <h2>
              Kindness must always come with responsibility.
            </h2>

            <p>
              Providing food is important, but the way it is
              provided matters just as much. We believe that
              responsible service should protect people's dignity,
              health and trust.
            </p>

          </div>


          <div className="anna-values-grid">

            <div className="anna-value-card">
              <ShieldCheck />
              <h3>Food Safety</h3>
              <p>
                Clean preparation areas, safe handling, appropriate
                storage and attention to food freshness should be
                central to every food-service activity.
              </p>
            </div>

            <div className="anna-value-card">
              <Smile />
              <h3>Human Dignity</h3>
              <p>
                Nobody should be judged, humiliated or treated
                differently because they need assistance with food.
              </p>
            </div>

            <div className="anna-value-card">
              <Wheat />
              <h3>Nutritious Choices</h3>
              <p>
                Where resources and circumstances allow, meals
                should aim to provide a sensible balance of
                nutritious ingredients.
              </p>
            </div>

            <div className="anna-value-card">
              <ShieldCheck />
              <h3>Honest Management</h3>
              <p>
                Donations and programme expenses should be recorded
                carefully, with proper financial accountability.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          VOLUNTEERS
      ================================================= */}

      <section className="anna-section anna-volunteer-section">

        <div className="anna-container anna-volunteer-grid">

          <div className="anna-volunteer-image">

            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=85"
              alt="People working together in a community service activity"
            />

          </div>

          <div className="anna-volunteer-content">

            <span className="anna-eyebrow">
              BE PART OF THE CHANGE
            </span>

            <h2>
              A caring community begins with people like you.
            </h2>

            <p>
              A meaningful food-service programme needs more than
              ingredients. It needs people who are willing to give
              their time, share their skills and work together for
              a common purpose.
            </p>

            <p>
              Volunteers may be able to contribute through
              organising supplies, helping with preparation and
              distribution, coordinating with local communities,
              maintaining records or spreading awareness about
              food insecurity.
            </p>

            <p>
              Whether someone can give a few hours, help organise
              resources or simply encourage others to participate,
              every responsible contribution can matter.
            </p>

            <Link
              to="/get-involved"
              className="anna-primary-button"
            >
              <Users size={18} />
              Join as a Volunteer
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>


      {/* =================================================
          DONATION AND SUPPORT
      ================================================= */}

      <section className="anna-support-section">

        <div className="anna-container">

          <div className="anna-support-card">

            <div className="anna-support-icon">
              <HandHeart size={32} />
            </div>

            <span className="anna-eyebrow">
              YOUR SUPPORT CAN HELP
            </span>

            <h2>
              Together, we can make kindness a daily practice.
            </h2>

            <p>
              Your encouragement, time and support can help the
              Foundation work towards responsible food-assistance
              programmes. Contributions intended for Anna Seva
              should be used for their stated charitable purpose
              and documented transparently.
            </p>

            <p className="anna-support-note">
              Please contact the Foundation for programme details
              and current contribution arrangements.
            </p>

            <div className="anna-support-actions">

              <Link
                to="/donate"
                className="anna-primary-button"
              >
                <Heart size={18} />
                Support the Foundation
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="anna-light-button"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          CLOSING SECTION
      ================================================= */}

      <section className="anna-closing-section">

        <div className="anna-container">

          <div className="anna-closing-icon">
            <Utensils size={31} />
          </div>

          <span className="anna-eyebrow">
            ANNA SEVA
          </span>

          <h2>
            Because no act of kindness is ever too small.
          </h2>

          <p>
            We dream of a community where people notice one
            another's struggles, where food is respected and
            shared responsibly, and where helping someone in need
            is seen not as an obligation but as a privilege of
            being human.
          </p>

          <p>
            This is the spirit with which Nayi Soch Ki Nayi Udaan
            Foundation wishes to move forward: one thoughtful step,
            one caring heart and one meaningful effort at a time.
          </p>

          <span>
            A New Thought. A Better Tomorrow.
          </span>

        </div>

      </section>

    </main>

  );

}
