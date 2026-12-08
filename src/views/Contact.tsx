import { FormEvent, useState } from "react";
import styled from "styled-components";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Main = styled.main`
  background: var(--obsidian);
  color: var(--text-light);
  padding-top: calc(var(--nav-height) + clamp(3.5rem, 7vw, 6rem));
  padding-bottom: clamp(5rem, 9vw, 7.5rem);
`;

const Container = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--gutter);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: clamp(3rem, 6vw, 6rem);
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Title = styled.h1`
  font-size: clamp(3rem, 7vw, 4.75rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  color: #ffffff;
  margin-bottom: 1.25rem;
`;

const Lead = styled.p`
  font-size: 1.0625rem;
  color: var(--text-light-muted);
  max-width: 48ch;
  margin-bottom: 2.5rem;
`;

const ChannelList = styled.div`
  border-top: 1px solid var(--line-dark);
`;

const ChannelRow = styled.div`
  padding: 1.35rem 0;
  border-bottom: 1px solid var(--line-dark);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const ChannelLabel = styled.span`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-light-muted);
`;

const ChannelLink = styled.a`
  font-size: 1.125rem;
  font-weight: 600;
  color: #ffffff;
  text-decoration: none;
  width: fit-content;
  transition: color 0.2s ease;

  &:hover {
    color: var(--amber);
  }
`;

const FormPanel = styled.form`
  background: var(--pine);
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-md);
  padding: clamp(1.75rem, 4vw, 2.75rem);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const FormHeading = styled.h2`
  font-size: 1.875rem;
  color: #ffffff;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(244, 247, 250, 0.84);
`;

const Input = styled.input`
  height: 48px;
  padding: 0 1rem;
  font-size: 0.9375rem;
  color: #ffffff;
  background: rgba(18, 20, 22, 0.65);
  border: 1px solid var(--line-dark-strong);
  border-radius: var(--radius-sm);

  &::placeholder {
    color: rgba(154, 167, 184, 0.65);
  }
`;

const Textarea = styled.textarea`
  min-height: 132px;
  padding: 0.85rem 1rem;
  font-size: 0.9375rem;
  color: #ffffff;
  background: rgba(18, 20, 22, 0.65);
  border: 1px solid var(--line-dark-strong);
  border-radius: var(--radius-sm);
  resize: vertical;

  &::placeholder {
    color: rgba(154, 167, 184, 0.65);
  }
`;

const SubmitButton = styled.button`
  height: 50px;
  padding: 0 1.75rem;
  width: fit-content;
  border: none;
  border-radius: var(--radius-pill);
  background: #ffffff;
  color: var(--obsidian);
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background: var(--amber);
    color: #ffffff;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const Feedback = styled.p<{ $error?: boolean }>`
  font-size: 0.9375rem;
  color: ${({ $error }) => ($error ? "#ef4444" : "var(--sage)")};
`;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !message.trim()
    ) {
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent(`ALG Snow inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\nReply to: ${email.trim()}`
    );
    window.location.href = `mailto:algsnowcompany@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <>
      <Navbar />
      <Main>
        <Container>
          <div>
            <Title>Contact us</Title>
            <Lead>
              Questions about Season 01 outerwear, nonprofit partnerships, or
              collaborations? Reach out directly—we read every note.
            </Lead>

            <ChannelList>
              <ChannelRow>
                <ChannelLabel>Email</ChannelLabel>
                <ChannelLink href="mailto:algsnowcompany@gmail.com">
                  algsnowcompany@gmail.com
                </ChannelLink>
              </ChannelRow>
              <ChannelRow>
                <ChannelLabel>Instagram</ChannelLabel>
                <ChannelLink
                  href="https://www.instagram.com/algofficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @algofficial
                </ChannelLink>
              </ChannelRow>
            </ChannelList>
          </div>

          <FormPanel onSubmit={handleSubmit} noValidate>
            <FormHeading>Send a message</FormHeading>

            <Field>
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Your name"
                autoComplete="name"
              />
            </Field>

            <Field>
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@domain.com"
                autoComplete="email"
              />
            </Field>

            <Field>
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Tell us what you have in mind."
              />
            </Field>

            <SubmitButton type="submit">Open email draft</SubmitButton>

            {status === "error" && (
              <Feedback $error role="alert">
                Fill in your name, a valid email address, and a message first.
              </Feedback>
            )}
            {status === "sent" && (
              <Feedback role="status">
                Your email draft is ready to send to algsnowcompany@gmail.com.
              </Feedback>
            )}
          </FormPanel>
        </Container>
      </Main>
      <Footer />
    </>
  );
}
