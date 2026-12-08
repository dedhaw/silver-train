import styled from "styled-components";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SeasonLineup from "../components/SeasonLineup";
import DropWaitlist from "../components/DropWaitlist";

const Hero = styled.section`
  position: relative;
  min-height: 76svh;
  display: flex;
  align-items: flex-end;
  background: var(--obsidian);
  overflow: hidden;
`;

const HeroImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 32%;
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(18, 20, 22, 0.54) 0%,
    rgba(18, 20, 22, 0.28) 42%,
    rgba(18, 20, 22, 0.96) 100%
  );
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: calc(var(--nav-height) + 4rem) var(--gutter) clamp(3rem, 7vh, 5rem);
  color: #ffffff;
`;

const HeroTitle = styled.h1`
  font-size: clamp(3rem, 7.5vw, 5.5rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  color: #ffffff;
  max-width: 14ch;
`;

const HeroLead = styled.p`
  margin-top: 1.25rem;
  max-width: 52ch;
  font-size: 1.125rem;
  color: rgba(244, 247, 250, 0.82);
`;

export default function Apparel() {
  return (
    <>
      <Navbar transparent />
      <main>
        <Hero>
          <HeroImage
            src="/guy.jpg"
            alt="Skier standing in fresh snow surrounded by winter pines"
          />
          <Scrim aria-hidden="true" />
          <HeroContent>
            <HeroTitle>Apparel coming soon</HeroTitle>
            <HeroLead>
              Season 01 is in final production. Technical storm shells,
              heavyweight thermal fleece, and cold-weather staples—with 20% of
              every purchase funding youth snow sports access.
            </HeroLead>
          </HeroContent>
        </Hero>

        <SeasonLineup />

        <DropWaitlist
          surface="light"
          heading="First access when Season 01 opens"
          subcopy="Leave your email and we will send one dispatch the day the store goes live."
        />
      </main>
      <Footer />
    </>
  );
}
