import { Link } from "react-router-dom";
import styled from "styled-components";

const FooterWrapper = styled.footer`
  background: var(--obsidian);
  color: var(--text-light-muted);
  border-top: 1px solid var(--line-dark);
`;

const FooterGrid = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: clamp(4rem, 7vw, 5.5rem) var(--gutter) 3.25rem;
  display: grid;
  grid-template-columns: minmax(260px, 1.8fr) repeat(2, minmax(160px, 1fr));
  gap: 3rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
`;

const BrandCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 42ch;
`;

const BrandRow = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  color: #ffffff;
  width: fit-content;
`;

const LogoImg = styled.img`
  height: 32px;
  width: auto;
`;

const BrandTitle = styled.span`
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const MissionCopy = styled.p`
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--text-light-muted);
`;

const Col = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ColHeading = styled.h2`
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 0;
  margin-bottom: 0.25rem;
`;

const FooterLink = styled(Link)`
  text-decoration: none;
  font-size: 0.9375rem;
  color: var(--text-light-muted);
  width: fit-content;
  transition: color 0.2s ease;

  &:hover {
    color: var(--glacier);
  }
`;

const ExternalLink = styled.a`
  text-decoration: none;
  font-size: 0.9375rem;
  color: var(--text-light-muted);
  width: fit-content;
  transition: color 0.2s ease;

  &:hover {
    color: var(--glacier);
  }
`;

const BottomBar = styled.div`
  border-top: 1px solid var(--line-dark);
`;

const BottomInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 1.25rem var(--gutter);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8125rem;
  color: rgba(154, 167, 184, 0.65);
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <FooterGrid>
        <BrandCol>
          <BrandRow to="/">
            <LogoImg src="/logo.png" alt="ALG Snow emblem" />
            <BrandTitle>ALG Snow</BrandTitle>
          </BrandRow>
          <MissionCopy>
            Independent winter apparel built for storm days and high elevation.
            20% of every purchase funds youth snow sports access through The
            Better Mountain Project.
          </MissionCopy>
        </BrandCol>

        <Col>
          <ColHeading>Navigate</ColHeading>
          <FooterLink to="/">Home</FooterLink>
          <FooterLink to="/apparel">Season 01</FooterLink>
          <FooterLink to="/mission">Our Story</FooterLink>
          <FooterLink to="/contact">Contact</FooterLink>
        </Col>

        <Col>
          <ColHeading>Connect</ColHeading>
          <ExternalLink href="mailto:algsnowcompany@gmail.com">
            algsnowcompany@gmail.com
          </ExternalLink>
          <ExternalLink
            href="https://www.instagram.com/algofficial/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram (@algofficial)
          </ExternalLink>
          <ExternalLink
            href="https://theserviceboard.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Service Board
          </ExternalLink>
          <ExternalLink
            href="https://sharewinterfoundation.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Share Winter Foundation
          </ExternalLink>
        </Col>
      </FooterGrid>

      <BottomBar>
        <BottomInner>
          <span>© {new Date().getFullYear()} ALG Snow. All rights reserved.</span>
          <span>Built by Dev Dhawan</span>
        </BottomInner>
      </BottomBar>
    </FooterWrapper>
  );
}
