import { useState } from "react";
import styled from "styled-components";

interface GarmentSpec {
  id: string;
  code: string;
  name: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
}

const PIECES: GarmentSpec[] = [
  {
    id: "shell",
    code: "S01-01",
    name: "3L Alpine Shell",
    category: "Storm Outerwear",
    summary:
      "Three-layer storm shell engineered for deep Pacific Northwest snowpacks and wind-scoured ridgelines. Articulated sleeves and helmet-compatible hood cut for zero restriction.",
    image: "/guy.jpg",
    imageAlt: "Skier in deep alpine powder beside snow-laden evergreens",
    specs: [
      { label: "Construction", value: "3-Layer Seam-Sealed" },
      { label: "Fit", value: "Articulated Freeride" },
      { label: "Conditions", value: "Storm / Deep Powder" },
      { label: "Status", value: "Final Production" },
    ],
  },
  {
    id: "fleece",
    code: "S01-02",
    name: "Heavyweight Thermal Fleece",
    category: "Midlayer Insulation",
    summary:
      "High-loft thermal warmth tuned to breathe under a shell on steep bootpacks and stand alone on cold dawn-patrol mornings in the parking lot.",
    image: "/jump.jpg",
    imageAlt: "Freestyle skier airborne above an alpine ridge against blue sky",
    specs: [
      { label: "Construction", value: "High-Loft Grid Fleece" },
      { label: "Fit", value: "Relaxed Layering" },
      { label: "Conditions", value: "All-Season Midlayer" },
      { label: "Status", value: "Final Production" },
    ],
  },
  {
    id: "beanie",
    code: "S01-03",
    name: "Summit Ribbed Beanie",
    category: "Cold-Weather Staple",
    summary:
      "Dense fisherman-rib knit finished with the woven ALG antler emblem. Built to hold its shape through wet chairlift rides and sub-zero mornings.",
    image: "/mountain.jpeg",
    imageAlt: "Alpenglow illuminating rugged snow-covered alpine peaks",
    specs: [
      { label: "Construction", value: "Heavy Fisherman Rib" },
      { label: "Detail", value: "Woven ALG Antler Mark" },
      { label: "Conditions", value: "Sub-Zero / Everyday" },
      { label: "Status", value: "Final Production" },
    ],
  },
];

const Wrap = styled.section`
  background: var(--obsidian);
  color: var(--text-light);
  padding: clamp(5rem, 9vw, 7.5rem) var(--gutter);
  border-top: 1px solid var(--line-dark);
`;

const Inner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 5vw, 3.75rem);
`;

const Heading = styled.h2`
  font-size: clamp(2.25rem, 4.8vw, 3.75rem);
  color: #ffffff;
  max-width: 16ch;
`;

const Subcopy = styled.p`
  font-size: 1rem;
  color: var(--text-light-muted);
  max-width: 46ch;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 4vw, 4rem);
  align-items: stretch;

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
  }
`;

const TabList = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line-dark);
`;

const TabButton = styled.button<{ $active: boolean }>`
  text-align: left;
  width: 100%;
  padding: 1.5rem 1.25rem;
  border: none;
  border-bottom: 1px solid var(--line-dark);
  border-left: 2px solid
    ${({ $active }) => ($active ? "var(--glacier)" : "transparent")};
  background: ${({ $active }) =>
    $active ? "var(--basalt)" : "transparent"};
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: var(--basalt);
  }
`;

const TabTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 0.4rem;
`;

const TabName = styled.span`
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.2vw, 1.65rem);
  font-weight: 600;
  color: #ffffff;
`;

const TabCode = styled.span<{ $active: boolean }>`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: ${({ $active }) =>
    $active ? "var(--glacier)" : "var(--text-light-muted)"};
`;

const TabCategory = styled.span`
  display: block;
  font-size: 0.875rem;
  color: var(--text-light-muted);
`;

const DetailPanel = styled.div`
  background: var(--basalt);
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const PreviewFrame = styled.div`
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--obsidian);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s var(--ease-out);
  }

  &:hover img {
    transform: scale(1.03);
  }
`;

const DetailBody = styled.div`
  padding: clamp(1.5rem, 3vw, 2.25rem);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const DetailSummary = styled.p`
  font-size: 0.96875rem;
  color: rgba(244, 247, 250, 0.84);
  line-height: 1.65;
`;

const SpecGrid = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line-dark);

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const SpecItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const SpecLabel = styled.dt`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-light-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const SpecValue = styled.dd`
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #ffffff;
`;

export default function SeasonLineup() {
  const [activeId, setActiveId] = useState<string>(PIECES[0].id);
  const active = PIECES.find((p) => p.id === activeId) ?? PIECES[0];

  return (
    <Wrap aria-labelledby="lineup-heading">
      <Inner>
        <Header>
          <Heading id="lineup-heading">Season 01 technical kit</Heading>
          <Subcopy>
            Three foundational pieces built for cold elevation and deep winter
            days—no filler SKUs, no resort-markup bloat.
          </Subcopy>
        </Header>

        <Grid>
          <TabList role="tablist" aria-label="Season 01 pieces">
            {PIECES.map((piece) => {
              const isSelected = piece.id === active.id;
              return (
                <TabButton
                  key={piece.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  $active={isSelected}
                  onClick={() => setActiveId(piece.id)}
                >
                  <TabTop>
                    <TabName>{piece.name}</TabName>
                    <TabCode $active={isSelected}>{piece.code}</TabCode>
                  </TabTop>
                  <TabCategory>{piece.category}</TabCategory>
                </TabButton>
              );
            })}
          </TabList>

          <DetailPanel role="tabpanel" aria-label={active.name}>
            <PreviewFrame>
              <img src={active.image} alt={active.imageAlt} />
            </PreviewFrame>
            <DetailBody>
              <DetailSummary>{active.summary}</DetailSummary>
              <SpecGrid>
                {active.specs.map((spec) => (
                  <SpecItem key={spec.label}>
                    <SpecLabel>{spec.label}</SpecLabel>
                    <SpecValue>{spec.value}</SpecValue>
                  </SpecItem>
                ))}
              </SpecGrid>
            </DetailBody>
          </DetailPanel>
        </Grid>
      </Inner>
    </Wrap>
  );
}
