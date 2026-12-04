
import React from 'react'
import {
  HeartHandshake,
  HandHeart,
  Users,
  Baby,
  Heart,
  Home,
  Utensils,
  GraduationCap,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  HelpingHand as HelpingHandIcon,
  Sparkles,
  Handshake,
} from 'lucide-react'

import {
  PageIntro,
  SectionTitle,
} from '../components'

import './HelpingHand.css'


export default function HelpingHand() {

  const supportAreas = [
    {
      icon: Utensils,
      title: 'Food and Essential Support',
      text: 'A lack of food and basic necessities can make an already difficult situation even harder. We aim to support vulnerable individuals and families through food assistance and essential supplies, with dignity and compassion.'
    },
    {
      icon: GraduationCap,
      title: 'Support for Children',
      text: 'Every child deserves the opportunity to learn, grow and dream. We want to help children from economically weaker backgrounds access educational materials, learning resources and encouragement to continue their education.'
    },
    {
      icon: Heart,
      title: 'Women Empowerment',
      text: 'Women deserve equal opportunities, respect and the freedom to shape their futures. Our vision includes supporting women through awareness, education, skill development and opportunities for greater independence.'
    },
    {
      icon: Home,
      title: 'Support for Vulnerable Families',
      text: 'Some families face challenges that make everyday life difficult. We aim to extend support through essential supplies, community assistance and connections with available welfare resources.'
    },
    {
      icon: Users,
      title: 'Care for Senior Citizens',
      text: 'Older people deserve respect, companionship and care. We hope to support senior citizens who may be isolated, financially vulnerable or in need of assistance with everyday essentials.'
    },
    {
      icon: Baby,
      title: 'Child Welfare and Protection',
      text: 'Children need safe environments, proper care and the opportunity to develop with confidence. We support the broader charitable goal of promoting child welfare, awareness and access to essential support.'
    }
  ]


  const waysToHelp = [
    {
      icon: HandHeart,
      title: 'Offer Your Time',
      text: 'Volunteer your time, skills and energy to support charitable activities and community initiatives.'
    },
    {
      icon: HeartHandshake,
      title: 'Support a Cause',
      text: 'Contribute towards eligible charitable activities after reviewing the Foundation’s donation and financial information.'
    },
    {
      icon: Handshake,
      title: 'Build Partnerships',
      text: 'Work with us through responsible collaborations, local community groups and organisations.'
    }
  ]


  return (

    <main className="helping-hand-page">

      {/* HERO SECTION */}

      <PageIntro
        eyebrow="COMPASSION IN ACTION"
        title="A Helping Hand Can Make a World of Difference"
        description="Sometimes, a little support can bring relief to a difficult day. Sometimes, a kind gesture can remind someone that they are not alone. Through Helping Hand, Nayi Soch Ki Nayi Udaan Foundation seeks to work towards a society where care, dignity and opportunity reach those who need them most."
      />


      {/* INTRODUCTION */}

      <section className="hh-introduction section-padding">

        <div className="container hh-intro-grid">

          <div className="hh-intro-content">

            <span className="eyebrow">
              THE HEART OF HELPING HAND
            </span>

            <h2>
              Humanity begins when we care about one another.
            </h2>

            <p>
              Every community has people who are quietly facing
              difficult circumstances. A family struggling to
              arrange its daily meals. A child who wants to study
              but lacks basic learning materials. An elderly
              person who needs care, companionship and support.
              A woman searching for an opportunity to become
              financially independent.
            </p>

            <p>
              Their challenges may be different, but they share
              one important need: the opportunity to live with
              dignity, security and hope.
            </p>

            <p>
              Helping Hand reflects our belief that serving
              humanity is not limited to one particular activity.
              It means recognising genuine needs, listening
              without judgement and making thoughtful efforts
              to support people through difficult moments.
            </p>

            <p>
              We want this initiative to grow through compassion,
              responsible action and the participation of people
              who believe that a better society is built when
              nobody is treated as unimportant.
            </p>

          </div>


          <div className="hh-intro-visual">

            <div className="hh-visual-card">

              <div className="hh-visual-icon">
                <HeartHandshake size={58} strokeWidth={1.4}/>
              </div>

              <span>OUR BELIEF</span>

              <h3>
                No act of kindness is too small.
              </h3>

              <p>
                A caring heart, a helping hand and a shared
                responsibility can make communities stronger.
              </p>

            </div>

            <div className="hh-floating-note">
              <Heart size={18}/>
              <span>Care. Respect. Humanity.</span>
            </div>

          </div>

        </div>

      </section>


      {/* OUR PURPOSE */}

      <section className="hh-purpose section-padding">

        <div className="container">

          <SectionTitle
            eyebrow="WHY THIS INITIATIVE MATTERS"
            title="Help should reach people with dignity."
            text="We believe charitable support should go beyond temporary assistance. It should recognise people's circumstances, respect their dignity and encourage opportunities for a more secure future."
            centered
          />


          <div className="hh-purpose-grid">

            <article className="hh-purpose-card">
              <div className="hh-purpose-icon">
                <Heart size={27}/>
              </div>

              <h3>Compassion Without Judgement</h3>

              <p>
                Every person deserves kindness and respect,
                regardless of their financial condition,
                background or circumstances. We believe
                assistance should always be offered with
                sensitivity and understanding.
              </p>
            </article>


            <article className="hh-purpose-card">
              <div className="hh-purpose-icon">
                <ShieldCheck size={27}/>
              </div>

              <h3>Responsible Support</h3>

              <p>
                Helping others also means being responsible.
                We aim to understand genuine needs, use available
                resources carefully and maintain transparency
                in charitable activities.
              </p>
            </article>


            <article className="hh-purpose-card">
              <div className="hh-purpose-icon">
                <Sparkles size={27}/>
              </div>

              <h3>Hope and Opportunity</h3>

              <p>
                Support should help people move forward.
                Along with immediate assistance, we value
                education, awareness, skill development and
                opportunities that can strengthen lives.
              </p>
            </article>

          </div>

        </div>

      </section>


      {/* AREAS OF SUPPORT */}

      <section className="hh-support section-padding">

        <div className="container">

          <SectionTitle
            eyebrow="WHERE WE HOPE TO HELP"
            title="Different needs. One shared responsibility."
            text="Helping Hand brings together several areas of charitable concern. These are the fields in which the Foundation seeks to contribute as resources, partnerships and appropriate arrangements become available."
            centered
          />


          <div className="hh-support-grid">

            {supportAreas.map((item, index) => {

              const Icon = item.icon

              return (

                <article
                  className="hh-support-card"
                  key={item.title}
                >

                  <div className="hh-card-top">

                    <span className="hh-card-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="hh-support-icon">
                      <Icon size={25} strokeWidth={1.7}/>
                    </div>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                </article>

              )

            })}

          </div>

        </div>

      </section>


      {/* HUMAN DIGNITY SECTION */}

      <section className="hh-dignity section-padding">

        <div className="container hh-dignity-grid">

          <div className="hh-dignity-art">

            <div className="hh-dignity-circle">
              <HandHeart size={90} strokeWidth={1.2}/>
            </div>

            <span className="hh-dignity-caption">
              TOGETHER, WE CAN MAKE A DIFFERENCE
            </span>

          </div>


          <div className="hh-dignity-content">

            <span className="eyebrow">
              MORE THAN MATERIAL SUPPORT
            </span>

            <h2>
              Helping someone is also about making them feel seen.
            </h2>

            <p>
              Not every person who needs help asks for it.
              Some people hesitate because they feel embarrassed.
              Others have spent years trying to manage their
              difficulties quietly.
            </p>

            <p>
              That is why we believe the manner in which help
              is offered matters just as much as the help itself.
              A person should never feel that they have lost
              their dignity simply because they need assistance.
            </p>

            <p>
              We want our approach to be guided by empathy,
              patience, fairness and respect. Whether the
              support involves essential supplies, educational
              assistance or community outreach, the individual
              must always remain at the centre of our efforts.
            </p>

          </div>

        </div>

      </section>


      {/* HOW PEOPLE CAN HELP */}

      <section className="hh-participate section-padding">

        <div className="container">

          <SectionTitle
            eyebrow="BE PART OF THE CHANGE"
            title="A helping hand can come from anyone."
            text="Social change does not belong to one organisation or one individual. It grows when people come together and contribute in ways that are meaningful and responsible."
            centered
          />


          <div className="hh-participate-grid">

            {waysToHelp.map((item) => {

              const Icon = item.icon

              return (

                <article
                  className="hh-participate-card"
                  key={item.title}
                >

                  <Icon size={34} strokeWidth={1.6}/>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                </article>

              )

            })}

          </div>

        </div>

      </section>


      {/* OUR COMMITMENT */}

      <section className="hh-commitment section-padding">

        <div className="container">

          <div className="hh-commitment-box">

            <span className="eyebrow">
              OUR COMMITMENT
            </span>

            <h2>
              We may not be able to solve every problem,
              but we can choose not to ignore it.
            </h2>

            <p>
              Helping Hand represents a continuing commitment
              to the values of kindness, service and shared
              responsibility. As the Foundation develops its
              programmes, we aim to work thoughtfully, involve
              communities and communicate our activities
              honestly.
            </p>

            <p>
              We understand that meaningful social work takes
              time, planning, resources and trust. We do not
              measure our purpose through promises or impressive
              numbers. We believe that every genuine effort
              should be guided by care and accountability.
            </p>

            <div className="hh-commitment-sign">
              <Heart size={18}/>
              <span>A New Thought. A Better Tomorrow.</span>
            </div>

          </div>

        </div>

      </section>


      {/* CALL TO ACTION */}

      <section className="hh-cta section-padding">

        <div className="container">

          <div className="hh-cta-content">

            <span className="eyebrow">
              BE A PART OF HUMANITY
            </span>

            <h2>
              Together, let us make kindness a part of everyday life.
            </h2>

            <p>
              Your time, encouragement, skills and responsible
              support can help strengthen the Foundation's
              charitable vision. Join us in working towards
              communities where people care for one another.
            </p>


            <div className="hh-cta-buttons">

              <a
                href="/get-involved"
                className="hh-btn hh-btn-light"
              >
                Get Involved
                <ArrowRight size={18}/>
              </a>

              <a
                href="/contact"
                className="hh-btn hh-btn-outline"
              >
                Contact Us
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>

  )

}
