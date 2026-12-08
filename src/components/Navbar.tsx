import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";

interface NavbarProps {
  transparent?: boolean;
}

const HeaderWrap = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: ${({ $scrolled }) =>
    $scrolled ? "0.75rem var(--gutter)" : "0 var(--gutter)"};
  transition: padding 0.35s var(--ease-out);
  pointer-events: none;
`;

const Bar = styled.div<{ $scrolled: boolean; $solid: boolean }>`
  pointer-events: auto;
  width: 100%;
  max-width: ${({ $scrolled }) => ($scrolled ? "960px" : "var(--max-width)")};
  margin: 0 auto;
  height: ${({ $scrolled }) => ($scrolled ? "58px" : "var(--nav-height)")};
  padding: ${({ $scrolled }) => ($scrolled ? "0 1.25rem 0 1.5rem" : "0")};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  border-radius: ${({ $scrolled }) => ($scrolled ? "var(--radius-pill)" : "0")};
  background: ${({ $scrolled, $solid }) =>
    $scrolled
      ? "rgba(12, 17, 25, 0.78)"
      : $solid
        ? "rgba(8, 11, 16, 0.92)"
        : "transparent"};
  backdrop-filter: ${({ $scrolled, $solid }) =>
    $scrolled || $solid ? "blur(18px) saturate(140%)" : "none"};
  border: 1px solid
    ${({ $scrolled }) => ($scrolled ? "var(--line-dark-strong)" : "transparent")};
  border-bottom-color: ${({ $scrolled, $solid }) =>
    $scrolled
      ? "var(--line-dark-strong)"
      : $solid
        ? "var(--line-dark)"
        : "rgba(244, 247, 250, 0.12)"};
  box-shadow: ${({ $scrolled }) =>
    $scrolled ? "0 16px 40px rgba(0, 0, 0, 0.42)" : "none"};
  transition: max-width 0.4s var(--ease-out),
    height 0.35s var(--ease-out),
    padding 0.35s var(--ease-out),
    background-color 0.3s var(--ease-out),
    border-radius 0.35s var(--ease-out),
    border-color 0.3s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
`;

const BrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  color: #ffffff;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }
`;

const BrandMark = styled.img`
  height: 30px;
  width: auto;
  object-fit: contain;
`;

const BrandName = styled.span`
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 820px) {
    display: none;
  }
`;

const NavItem = styled(Link)<{ $active: boolean }>`
  position: relative;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: ${({ $active }) => ($active ? "#ffffff" : "rgba(244, 247, 250, 0.72)")};
  transition: color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -6px;
    height: 1.5px;
    background: var(--glacier);
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transform-origin: left center;
    transition: transform 0.25s var(--ease-out);
  }

  &:hover {
    color: #ffffff;

    &::after {
      transform: scaleX(1);
    }
  }
`;

const NavCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 1.1rem;
  border-radius: var(--radius-pill);
  background: #ffffff;
  color: var(--obsidian);
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 600;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background: var(--glacier);
    color: var(--obsidian);
  }

  &:active {
    transform: translateY(1px);
  }

  @media (max-width: 820px) {
    display: none;
  }
`;

const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--line-dark-strong);
  border-radius: var(--radius-pill);
  background: rgba(244, 247, 250, 0.06);
  color: #ffffff;
  cursor: pointer;

  @media (max-width: 820px) {
    display: inline-flex;
  }
`;

const Backdrop = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(4, 6, 10, 0.72);
  backdrop-filter: blur(6px);
  z-index: 140;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.25s var(--ease-out);
`;

const Drawer = styled.aside<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(320px, 84vw);
  background: var(--obsidian);
  border-left: 1px solid var(--line-dark);
  color: #ffffff;
  z-index: 150;
  padding: 1.5rem var(--gutter) 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  transition: transform 0.3s var(--ease-out);
`;

const DrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--line-dark);
`;

const CloseButton = styled.button`
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line-dark-strong);
  border-radius: var(--radius-pill);
  background: transparent;
  color: #ffffff;
  font-size: 1.25rem;
  cursor: pointer;
`;

const DrawerNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-top: 2rem;
`;

const DrawerLink = styled(Link)<{ $active: boolean }>`
  text-decoration: none;
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 600;
  padding: 0.65rem 0;
  color: ${({ $active }) => ($active ? "var(--glacier)" : "rgba(244, 247, 250, 0.78)")};
  border-bottom: 1px solid var(--line-dark);

  &:hover {
    color: #ffffff;
  }
`;

const DrawerFooter = styled.p`
  font-size: 0.875rem;
  color: var(--text-light-muted);
  line-height: 1.55;
`;

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/apparel", label: "Season 01" },
  { to: "/mission", label: "Our Story" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ transparent = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <HeaderWrap $scrolled={scrolled}>
        <Bar $scrolled={scrolled} $solid={!transparent}>
          <BrandLink to="/" aria-label="ALG Snow home">
            <BrandMark src="/logo.png" alt="" aria-hidden="true" />
            <BrandName>ALG Snow</BrandName>
          </BrandLink>

          <Nav aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavItem
                key={item.to}
                to={item.to}
                $active={pathname === item.to}
              >
                {item.label}
              </NavItem>
            ))}
          </Nav>

          <NavCta to="/apparel">First Drop</NavCta>

          <MenuButton
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 6H17M3 10H17M3 14H17"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </MenuButton>
        </Bar>
      </HeaderWrap>

      <Backdrop $open={drawerOpen} onClick={() => setDrawerOpen(false)} />
      <Drawer $open={drawerOpen} aria-label="Mobile navigation" aria-hidden={!drawerOpen}>
        <div>
          <DrawerHeader>
            <BrandLink to="/" onClick={() => setDrawerOpen(false)}>
              <BrandMark src="/logo.png" alt="" aria-hidden="true" />
              <BrandName>ALG Snow</BrandName>
            </BrandLink>
            <CloseButton
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              ×
            </CloseButton>
          </DrawerHeader>

          <DrawerNav>
            {NAV_ITEMS.map((item) => (
              <DrawerLink
                key={item.to}
                to={item.to}
                $active={pathname === item.to}
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </DrawerLink>
            ))}
          </DrawerNav>
        </div>

        <DrawerFooter>
          20% of every ALG Snow purchase funds youth snow sports access via The
          Service Board and Share Winter Foundation.
        </DrawerFooter>
      </Drawer>
    </>
  );
}
