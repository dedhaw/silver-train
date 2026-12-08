import { useRef } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SeasonLineup from "../components/SeasonLineup";
import DropWaitlist from "../components/DropWaitlist";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Hero = styled.section`
  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background-color: var(--obsidian);
  overflow: hidden;
`;

const HeroBackdrop = styled.img`
  position: absolute;
  inset: -6% 0 -6% 0;
  width: 100%;
  height: 112%;
  object-fit: cover;
  object-position: center 58%;
  will-change: transform;
`;

const HeroScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(18, 20, 22, 0.5) 0%,
    rgba(18, 20, 22, 0.18) 38%,
    rgba(18, 20, 22, 0.84) 78%,
    rgba(18, 20, 22, 0.98) 100%
  );
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: calc(var(--nav-height) + 4rem) var(--gutter) 2.5rem;
  color: #ffffff;
`;

const HeroTitle = styled.h1`
  font-size: clamp(3.25rem, 8.2vw, 6.25rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.04em;
  max-width: 13ch;
  color: #ffffff;
`;

const HeroBottom = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
`;

const HeroLead = styled.p`
  max-width: 48ch;
  font-size: clamp(1rem, 1.4vw, 1.1875rem);
  line-height: 1.6;
  color: rgba(244, 247, 250, 0.82);
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 1.75rem;
  background: #ffffff;
  color: var(--obsidian);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
  border-radius: var(--radius-pill);
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background: var(--amber);
    color: #ffffff;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 1.75rem;
  background: rgba(28, 41, 34, 0.56);
  backdrop-filter: blur(10px);
  color: #ffffff;
  border: 1px solid var(--line-dark-strong);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
  border-radius: var(--radius-pill);
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background: rgba(244, 247, 250, 0.12);
    border-color: #ffffff;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const TelemetryStrip = styled.div`
  position: relative;
  z-index: 2;
  border-top: 1px solid var(--line-dark);
  background: rgba(18, 20, 22, 0.72);
  backdrop-filter: blur(12px);
`;

const TelemetryInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 1.15rem var(--gutter);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
`;

const TelemetryCell = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-right: 1rem;

  @media (min-width: 721px) {
    &:not(:last-child) {
      border-right: 1px solid var(--line-dark);
    }
  }
`;

const TelemetryKey = styled.span`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-light-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const TelemetryVal = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
`;

const LookbookBand = styled.section`
  background: var(--obsidian);
  padding: clamp(5rem, 9vw, 7.5rem) var(--gutter);
`;

const LookbookInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
`;

const LookbookGrid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: clamp(1rem, 2vw, 1.5rem);

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`;

const LookFrame = styled.div<{ $tall?: boolean }>`
  overflow: hidden;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-dark);
  aspect-ratio: ${({ $tall }) => ($tall ? "4 / 5" : "16 / 11")};
  background: var(--pine);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s var(--ease-out);
  }

  &:hover img {
    transform: scale(1.035);
  }
`;

const LookRight = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
`;

const EditorialCopy = styled.div`
  padding-top: 0.5rem;
`;

const EditorialHeading = styled.h2`
  font-size: clamp(2rem, 4vw, 3.25rem);
  color: #ffffff;
  margin-bottom: 1rem;
`;

const EditorialText = styled.p`
  font-size: 1rem;
  color: var(--text-light-muted);
  max-width: 48ch;
`;

const MissionSnowBand = styled.section`
  background: var(--snow);
  color: var(--text-dark);
  padding: clamp(5rem, 9vw, 7.5rem) var(--gutter);
`;

const MissionInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const BigStat = styled.div`
  font-family: var(--font-display);
  font-size: clamp(4.25rem, 9vw, 6.75rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--text-dark);
  margin-bottom: 1rem;
`;

const MissionHeading = styled.h2`
  font-size: clamp(2.125rem, 4.2vw, 3.25rem);
  color: var(--text-dark);
  margin-bottom: 1.15rem;
`;

const MissionBody = styled.p`
  font-size: 1.0625rem;
  color: var(--text-dark-muted);
  max-width: 52ch;
`;

const PartnerSplit = styled.div`
  margin-top: 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--line-light);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const PartnerShare = styled.span`
  font-family: var(--font-mono);
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--amber);
  display: block;
  margin-bottom: 0.3rem;
`;

const PartnerLink = styled.a`
  font-weight: 600;
  font-size: 1rem;
  color: var(--text-dark);
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: rgba(14, 20, 29, 0.3);

  &:hover {
    text-decoration-color: var(--text-dark);
  }
`;

const PartnerDesc = styled.p`
  margin-top: 0.35rem;
  font-size: 0.9375rem;
  color: var(--text-dark-muted);
`;

const DarkButton = styled(Link)`
  margin-top: 2.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 1.75rem;
  border-radius: var(--radius-pill);
  background: var(--obsidian);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background: var(--amber);
  }

  &:active {
    transform: translateY(1px);
  }
`;

const MissionPhoto = styled.div`
  overflow: hidden;
  border-radius: var(--radius-md);
  aspect-ratio: 4 / 3;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export default function Landing() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-parallax-img", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.from(".reveal-frame", {
          y: 28,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".lookbook-section",
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef}>
      <Navbar transparent />
      <main>
        <Hero className="hero-section">
          <HeroBackdrop
            className="hero-parallax-img"
            src="/heroBg.jpg"
            alt="Starry alpine night sky above snow-covered mountain peaks"
          />
          <HeroScrim aria-hidden="true" />

          <HeroContent>
            <HeroTitle>Built for the mountain. Shared with everyone.</HeroTitle>
            <HeroBottom>
              <HeroLead>
                ALG Snow crafts technical winter outerwear for deep days and
                high elevation. 20% of every order funds youth snow sports
                access.
              </HeroLead>
              <ActionRow>
                <PrimaryButton to="/apparel">Explore Season 01</PrimaryButton>
                <SecondaryButton to="/mission">Our Story</SecondaryButton>
              </ActionRow>
            </HeroBottom>
          </HeroContent>

          <TelemetryStrip>
            <TelemetryInner>
              <TelemetryCell>
                <TelemetryKey>Release</TelemetryKey>
                <TelemetryVal>Season 01 · In Production</TelemetryVal>
              </TelemetryCell>
              <TelemetryCell>
                <TelemetryKey>Give-Back</TelemetryKey>
                <TelemetryVal>20% of Every Purchase</TelemetryVal>
              </TelemetryCell>
              <TelemetryCell>
                <TelemetryKey>Partners</TelemetryKey>
                <TelemetryVal>The Service Board & Share Winter</TelemetryVal>
              </TelemetryCell>
            </TelemetryInner>
          </TelemetryStrip>
        </Hero>

        <LookbookBand className="lookbook-section" aria-labelledby="ethos-heading">
          <LookbookInner>
            <LookbookGrid>
              <LookFrame $tall className="reveal-frame">
                <img
                  src="/guy.jpg"
                  alt="Skier standing in deep alpine powder next to snow-laden evergreens"
                />
              </LookFrame>

              <LookRight>
                <EditorialCopy>
                  <EditorialHeading id="ethos-heading">
                    Precision winter gear without the gatekeeping
                  </EditorialHeading>
                  <EditorialText>
                    We strip away the inflated resort branding and focus on what
                    matters at altitude: stormproof shells, high-loft warmth,
                    and silhouettes engineered to move from first chair to last
                    lap.
                  </EditorialText>
                </EditorialCopy>

                <LookFrame className="reveal-frame">
                  <img
                    src="/jump.jpg"
                    alt="Skier grabbing skis mid-air above a snowy ridge against bluebird peaks"
                  />
                </LookFrame>
              </LookRight>
            </LookbookGrid>
          </LookbookInner>
        </LookbookBand>

        <SeasonLineup />

        <MissionSnowBand aria-labelledby="mission-heading">
          <MissionInner>
            <div>
              <BigStat>20%</BigStat>
              <MissionHeading id="mission-heading">
                The Better Mountain Project
              </MissionHeading>
              <MissionBody>
                Rising pass prices and gear costs have turned skiing and
                snowboarding into an exclusive club. Every ALG Snow purchase
                directs 20% straight to two nonprofits putting underprivileged
                kids on snow.
              </MissionBody>

              <PartnerSplit>
                <div>
                  <PartnerShare>10%</PartnerShare>
                  <PartnerLink
                    href="https://theserviceboard.org"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    The Service Board
                  </PartnerLink>
                  <PartnerDesc>
                    Seattle youth mentorship through snowboarding, gear, and
                    mountain transport.
                  </PartnerDesc>
                </div>

                <div>
                  <PartnerShare>10%</PartnerShare>
                  <PartnerLink
                    href="https://sharewinterfoundation.org"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Share Winter Foundation
                  </PartnerLink>
                  <PartnerDesc>
                    Nationwide programs building lifelong winter sport access
                    for underrepresented kids.
                  </PartnerDesc>
                </div>
              </PartnerSplit>

              <DarkButton to="/mission">See where your 20% goes</DarkButton>
            </div>

            <MissionPhoto>
              <img
                src="/mountain.jpeg"
                alt="Alpenglow illuminating rugged snow-covered alpine peaks at sunset"
              />
            </MissionPhoto>
          </MissionInner>
        </MissionSnowBand>

        <DropWaitlist surface="dark" />
      </main>
      <Footer />
    </div>
  );
}
