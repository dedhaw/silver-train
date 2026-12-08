import styled from "styled-components";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DropWaitlist from "../components/DropWaitlist";

const Hero = styled.section`
  position: relative;
  min-height: 76svh;
  display: flex;
  align-items: flex-end;
  background: var(--obsidian);
  overflow: hidden;
`;

const HeroImg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(8, 11, 16, 0.56) 0%,
    rgba(8, 11, 16, 0.28) 40%,
    rgba(8, 11, 16, 0.96) 100%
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
  max-width: 15ch;
`;

const HeroLead = styled.p`
  margin-top: 1.25rem;
  font-size: clamp(1.0625rem, 1.5vw, 1.2rem);
  color: rgba(244, 247, 250, 0.84);
  max-width: 50ch;
`;

const StoryBand = styled.section`
  background: var(--snow);
  color: var(--text-dark);
  padding: clamp(4.5rem, 8vw, 7rem) var(--gutter);
`;

const StoryInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
  }
`;

const SectionHeading = styled.h2`
  font-size: clamp(2.125rem, 4.2vw, 3.25rem);
  color: var(--text-dark);
  margin-bottom: 1.35rem;
`;

const Paragraph = styled.p`
  font-size: 1.0625rem;
  color: var(--text-dark-muted);
  max-width: 56ch;

  & + & {
    margin-top: 1.2rem;
  }
`;

const StoryPhoto = styled.div`
  overflow: hidden;
  border-radius: var(--radius-md);
  aspect-ratio: 4 / 3;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const AllocationBand = styled.section`
  background: var(--obsidian);
  color: #ffffff;
  padding: clamp(5rem, 8vw, 7rem) var(--gutter);
`;

const AllocationInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
`;

const AllocationHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
`;

const AllocationHeading = styled.h2`
  font-size: clamp(2.125rem, 4.2vw, 3.25rem);
  color: #ffffff;
`;

const AllocationSub = styled.p`
  max-width: 46ch;
  color: var(--text-light-muted);
  font-size: 1rem;
`;

const SplitBar = styled.div`
  display: flex;
  height: 8px;
  width: 100%;
  border-radius: var(--radius-pill);
  overflow: hidden;
  background: rgba(244, 247, 250, 0.1);
  margin-bottom: 3rem;
`;

const BarSliceA = styled.div`
  width: 10%;
  background: var(--glacier);
`;

const BarSliceB = styled.div`
  width: 10%;
  background: var(--alpenglow);
`;

const PartnerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2rem, 4vw, 3.5rem);
  border-top: 1px solid var(--line-dark);
  padding-top: 2.5rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const PartnerBlock = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const ShareStat = styled.div<{ $accent: "glacier" | "alpenglow" }>`
  font-family: var(--font-mono);
  font-size: clamp(2.25rem, 4.5vw, 3.25rem);
  font-weight: 500;
  line-height: 1;
  color: ${({ $accent }) =>
    $accent === "glacier" ? "var(--glacier)" : "var(--alpenglow)"};
`;

const PartnerTitle = styled.h3`
  font-size: clamp(1.625rem, 2.8vw, 2.125rem);
  color: #ffffff;
`;

const PartnerText = styled.p`
  font-size: 1rem;
  color: var(--text-light-muted);
  max-width: 52ch;
`;

const PartnerLink = styled.a`
  margin-top: 0.5rem;
  width: fit-content;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9375rem;
  text-decoration: underline;
  text-underline-offset: 5px;
  text-decoration-color: rgba(244, 247, 250, 0.35);
  transition: color 0.2s ease, text-decoration-color 0.2s ease;

  &:hover {
    color: var(--glacier);
    text-decoration-color: var(--glacier);
  }
`;

export default function Mission() {
  return (
    <>
      <Navbar transparent />
      <main>
        <Hero>
          <HeroImg
            src="/mission-bg.png"
            alt="Kids learning to ski together on a sunny mountain slope"
          />
          <Scrim aria-hidden="true" />
          <HeroContent>
            <HeroTitle>The Better Mountain Project</HeroTitle>
            <HeroLead>
              Where does your 20% go? Directly to organizations opening the
              mountain to kids priced out of winter sports.
            </HeroLead>
          </HeroContent>
        </Hero>

        <StoryBand id="about" aria-labelledby="problem-heading">
          <StoryInner>
            <div>
              <SectionHeading id="problem-heading">The problem</SectionHeading>
              <Paragraph>
                Snow sports are becoming more expensive and less accessible
                every winter. Between lift tickets, rentals, outerwear, and
                mountain transport, millions of kids grow up within sight of
                snowy peaks without ever getting the chance to ride them.
              </Paragraph>
              <Paragraph>
                The mountain should be open to everyone. That is why ALG Snow
                donates 20% of every purchase directly to nonprofits creating
                equitable, lasting snow sports opportunities for underprivileged
                youth.
              </Paragraph>
            </div>

            <StoryPhoto>
              <img
                src="/mountain.jpeg"
                alt="Alpenglow illuminating snow-covered alpine peaks"
              />
            </StoryPhoto>
          </StoryInner>
        </StoryBand>

        <AllocationBand aria-labelledby="allocation-heading">
          <AllocationInner>
            <AllocationHeader>
              <AllocationHeading id="allocation-heading">
                How every order is split
              </AllocationHeading>
              <AllocationSub>
                Twenty percent of every ALG Snow purchase is divided evenly
                between regional mentorship in Seattle and nationwide winter
                youth programs.
              </AllocationSub>
            </AllocationHeader>

            <SplitBar
              role="img"
              aria-label="20% total donation split into 10% for The Service Board and 10% for Share Winter Foundation"
            >
              <BarSliceA />
              <BarSliceB />
            </SplitBar>

            <PartnerGrid>
              <PartnerBlock>
                <ShareStat $accent="glacier">10%</ShareStat>
                <PartnerTitle>The Service Board</PartnerTitle>
                <PartnerText>
                  A Seattle nonprofit mentoring local youth through
                  snowboarding, outdoor community, and social justice
                  leadership—providing gear, lift access, and transportation at
                  no cost to participants.
                </PartnerText>
                <PartnerLink
                  href="https://theserviceboard.org"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit theserviceboard.org
                </PartnerLink>
              </PartnerBlock>

              <PartnerBlock>
                <ShareStat $accent="alpenglow">10%</ShareStat>
                <PartnerTitle>Share Winter Foundation</PartnerTitle>
                <PartnerText>
                  Working across the country to fund learn-to-ski and snowboard
                  programs that build lifelong winter sport participation for
                  thousands of kids each season.
                </PartnerText>
                <PartnerLink
                  href="https://sharewinterfoundation.org"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit sharewinterfoundation.org
                </PartnerLink>
              </PartnerBlock>
            </PartnerGrid>
          </AllocationInner>
        </AllocationBand>

        <DropWaitlist surface="dark" />
      </main>
      <Footer />
    </>
  );
}
