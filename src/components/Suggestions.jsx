
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { X, Send, Lightbulb, Mail } from "lucide-react";
import "./LearningPanels.css";

export default function Suggestions({ onClose }) {
  const [email, setEmail] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !suggestion.trim()) {
      setStatus("Please fill in both fields.");
      return;
    }

    setLoading(true);
    setStatus("");

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_email: email,
      message: suggestion,
    };

    try {
      // Send suggestion to CODEVERSE inbox
      await emailjs.send(
        serviceID,
        "template_3as0v1v",
        templateParams,
        publicKey
      );

      // Send confirmation email to the user
      await emailjs.send(
        serviceID,
        "template_3w03q56",
        templateParams,
        publicKey
      );

      setStatus("Suggestion submitted successfully!");
      setEmail("");
      setSuggestion("");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="learning-overlay" onClick={onClose}>
      <div
        className="learning-panel suggestion-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="panel-close" onClick={onClose} aria-label="Close">
          <X />
        </button>

        <div className="panel-icon suggestion-icon">
          <Lightbulb size={27} />
        </div>

        <span className="panel-eyebrow">YOUR VOICE MATTERS</span>
        <h2>Share a <span>Suggestion</span></h2>

        <p className="panel-intro">
          Have an idea to make CODEVERSE better? We'd love to hear it.
        </p>

        <form className="suggestion-form" onSubmit={handleSubmit}>
          <label htmlFor="suggestion-email">Your Email</label>

          <div className="suggestion-input-wrap">
            <Mail size={18} />
            <input
              id="suggestion-email"
              type="email"
              placeholder="yusikhan2525@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label htmlFor="suggestion-message">Your Suggestion</label>

          <textarea
            id="suggestion-message"
            placeholder="Tell us what you'd like to see in CODEVERSE..."
            rows={5}
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            required
          />

          <button className="panel-submit" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Submit Suggestion"}
            <Send size={17} />
          </button>

          {status && (
            <p className="suggestion-status" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
