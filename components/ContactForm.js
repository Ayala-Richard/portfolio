"use client";

import { useState } from "react";
import FormField from "@/components/FormField";

const emptyForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm); // controlled inputs
  const [errors, setErrors] = useState({}); // one message per invalid field
  const [status, setStatus] = useState(""); // "", "success" or "error"

  // Runs on every keystroke: updates the field that changed
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  // Returns an object of error messages (empty object = valid)
  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("success");
    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-xl space-y-4">
      <FormField
        label="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      <FormField
        label="Message"
        name="message"
        multiline
        value={form.message}
        onChange={handleChange}
        error={errors.message}
      />

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Send Message
      </button>

      {status === "success" && (
        <p role="alert" className="rounded-lg bg-green-600/10 p-3 text-green-600">
          Thank you! Your message has been sent.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-600/10 p-3 text-red-500">
          Please fix the errors above and try again.
        </p>
      )}
    </form>
  );
}