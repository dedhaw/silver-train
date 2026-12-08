import { FormEvent, useState } from "react";
import styled from "styled-components";

interface DropWaitlistProps {
  heading?: string;
  subcopy?: string;
  surface?: "dark" | "light";
}

const Section = styled.section<{ $light: boolean }>`
  background: ${({ $light }) => ($light ? "var(--snow)" : "var(--basalt)")};
  color: ${({ $light }) => ($light ? "var(--text-dark)" : "var(--text-light)")};
  border-top: 1px solid
    ${({ $light }) => ($light ? "var(--line-light)" : "var(--line-dark)")};
  padding: clamp(4.5rem, 8vw, 6.5rem) var(--gutter);
`;

const Inner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Heading = styled.h2`
  font-size: clamp(2.125rem, 4.2vw, 3.25rem);
  margin-bottom: 0.75rem;
`;

const Subcopy = styled.p<{ $light: boolean }>`
  max-width: 48ch;
  font-size: 1.0625rem;
  color: ${({ $light }) =>
    $light ? "var(--text-dark-muted)" : "var(--text-light-muted)"};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const Row = styled.div`
  display: flex;
  gap: 0.65rem;

  @media (max-width: 540px) {
    flex-direction: column;
  }
`;

const Input = styled.input<{ $light: boolean }>`
  flex: 1;
  min-width: 0;
  height: 52px;
  padding: 0 1.15rem;
  font-size: 0.9375rem;
  border-radius: var(--radius-pill);
  border: 1px solid
    ${({ $light }) =>
      $light ? "rgba(14, 20, 29, 0.22)" : "var(--line-dark-strong)"};
  background: ${({ $light }) =>
    $light ? "var(--white)" : "rgba(8, 11, 16, 0.72)"};
  color: ${({ $light }) => ($light ? "var(--text-dark)" : "#ffffff")};

  &::placeholder {
    color: ${({ $light }) =>
      $light ? "var(--text-dark-muted)" : "rgba(154, 167, 184, 0.7)"};
  }
`;

const Button = styled.button<{ $light: boolean }>`
  height: 52px;
  padding: 0 1.75rem;
  border: none;
  border-radius: var(--radius-pill);
  background: ${({ $light }) => ($light ? "var(--obsidian)" : "#ffffff")};
  color: ${({ $light }) => ($light ? "#ffffff" : "var(--obsidian)")};
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;

  &:hover {
    background: var(--glacier);
    color: var(--obsidian);
  }

  &:active {
    transform: translateY(1px);
  }
`;

const StatusMessage = styled.p<{ $error?: boolean; $light: boolean }>`
  font-size: 0.875rem;
  padding-left: 0.5rem;
  color: ${({ $error, $light }) =>
    $error ? "#ef4444" : $light ? "var(--glacier-deep)" : "var(--glacier)"};
`;

const HelperText = styled.p<{ $light: boolean }>`
  font-size: 0.8125rem;
  padding-left: 0.5rem;
  color: ${({ $light }) =>
    $light ? "var(--text-dark-muted)" : "rgba(154, 167, 184, 0.72)"};
`;

export default function DropWaitlist({
  heading = "Reserve Season 01 early access",
  subcopy = "Drop your email for the first release of ALG Snow outerwear and midlayers. One dispatch when the store opens.",
  surface = "dark",
}: DropWaitlistProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "joined">("idle");
  const light = surface === "light";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("joined");
    setEmail("");
  };

  return (
    <Section $light={light} aria-labelledby="waitlist-heading">
      <Inner>
        <div>
          <Heading id="waitlist-heading">{heading}</Heading>
          <Subcopy $light={light}>{subcopy}</Subcopy>
        </div>

        <Form onSubmit={handleSubmit} noValidate>
          <Row>
            <label
              htmlFor="drop-email"
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                overflow: "hidden",
                clip: "rect(0 0 0 0)",
              }}
            >
              Email address
            </label>
            <Input
              id="drop-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="you@domain.com"
              autoComplete="email"
              $light={light}
              aria-invalid={status === "error"}
            />
            <Button type="submit" $light={light}>
              Join drop list
            </Button>
          </Row>

          {status === "error" && (
            <StatusMessage $error $light={light} role="alert">
              Enter a valid email address to join the Season 01 list.
            </StatusMessage>
          )}
          {status === "joined" && (
            <StatusMessage $light={light} role="status">
              Confirmed. You are on the Season 01 early-access dispatch.
            </StatusMessage>
          )}
          {status === "idle" && (
            <HelperText $light={light}>
              20% of every Season 01 purchase supports youth snow sports access.
            </HelperText>
          )}
        </Form>
      </Inner>
    </Section>
  );
}
