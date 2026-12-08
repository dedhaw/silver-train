import { Link } from "react-router-dom";
import styled from "styled-components";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Main = styled.main`
  min-height: 76svh;
  background: var(--obsidian);
  color: var(--text-light);
  padding: calc(var(--nav-height) + 4rem) var(--gutter) 5rem;
  display: flex;
  align-items: center;
`;

const Inner = styled.div`
  max-width: var(--max-width);
  width: 100%;
  margin: 0 auto;
`;

const Code = styled.p`
  font-family: var(--font-mono);
  font-size: clamp(3.5rem, 8vw, 5.5rem);
  font-weight: 500;
  line-height: 1;
  color: var(--amber);
  margin-bottom: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  color: #ffffff;
  margin-bottom: 1rem;
`;

const Copy = styled.p`
  font-size: 1.0625rem;
  color: var(--text-light-muted);
  max-width: 48ch;
  margin-bottom: 2rem;
`;

const HomeButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 1.75rem;
  border-radius: var(--radius-pill);
  background: #ffffff;
  color: var(--obsidian);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
  transition: background-color 0.2s ease;

  &:hover {
    background: var(--amber);
    color: #ffffff;
  }
`;

export default function PNF() {
  return (
    <>
      <Navbar />
      <Main>
        <Inner>
          <Code>404</Code>
          <Title>Out of bounds</Title>
          <Copy>
            That page does not exist. Head back to the main trail to check out
            Season 01 apparel or read about The Better Mountain Project.
          </Copy>
          <HomeButton to="/">Return home</HomeButton>
        </Inner>
      </Main>
      <Footer />
    </>
  );
}
