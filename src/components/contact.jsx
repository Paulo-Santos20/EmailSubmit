import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import styled from "styled-components";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_smgmwvg",
        "template_fxcj0bl",
        form.current,
        "VN7l4JdeSMDzGexk8"
      )
      .then(
        (result) => {
          console.log(result.text);
          console.log("message sent");
          setStatus("sent");
        },
        (error) => {
          console.log(error.text);
          setStatus("error");
        }
      );
  };

  return (
    <StyledContactForm>
      <form ref={form} onSubmit={sendEmail}>
        <label htmlFor="user_name">Name</label>
        <input
          id="user_name"
          type="text"
          name="user_name"
          autoComplete="name"
          required
        />
        <label htmlFor="user_email">Email</label>
        <input
          id="user_email"
          type="email"
          name="user_email"
          autoComplete="email"
          required
        />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />
        <input
          type="submit"
          value={status === "sending" ? "Sending..." : "Send"}
          disabled={status === "sending"}
        />
        {status === "sent" && (
          <p role="status">Message sent successfully.</p>
        )}
        {status === "error" && (
          <p role="alert">Unable to send your message. Please try again.</p>
        )}
      </form>
    </StyledContactForm>
  );
};

export default Contact;

// Styles
const StyledContactForm = styled.div`
  width: 400px;

  form {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    width: 100%;
    font-size: 16px;

    input {
      width: 100%;
      height: 35px;
      padding: 7px;
      outline: none;
      border-radius: 5px;
      border: 1px solid rgb(220, 220, 220);

      &:focus {
        border: 2px solid rgba(0, 206, 158, 1);
      }
    }

    textarea {
      max-width: 100%;
      min-width: 100%;
      width: 100%;
      max-height: 100px;
      min-height: 100px;
      padding: 7px;
      outline: none;
      border-radius: 5px;
      border: 1px solid rgb(220, 220, 220);

      &:focus {
        border: 2px solid rgba(0, 206, 158, 1);
      }
    }

    label {
      margin-top: 1rem;
    }

    input[type="submit"] {
      margin-top: 2rem;
      cursor: pointer;
      background: rgb(249, 105, 14);
      color: white;
      border: none;
    }

    p {
      margin-top: 1rem;
      font-size: 14px;
    }
  }
`;
