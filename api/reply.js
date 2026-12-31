// Vercel serverless endpoint for the Little Box Of Us letter replies.
// Visitors do not need an account or login; FormSubmit delivers the message.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }

  const body = typeof req.body === "string" ? (() => {
    try { return JSON.parse(req.body); } catch { return {}; }
  })() : (req.body || {});

  const name = String(body.name || "Tanvi").trim().slice(0, 60);
  const message = String(body.message || "").trim().slice(0, 3000);
  const letter = String(body.letter || "A little letter").trim().slice(0, 120);
  const honey = String(body._honey || "");

  if (honey) {
    // Silently accept honeypot submissions so bots do not learn the filter.
    return res.status(200).json({ success: true });
  }
  if (!message) {
    return res.status(400).json({ success: false, message: "Please write a reply before sending." });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const upstream = await fetch("https://formsubmit.co/ajax/649f9af3b70eb9dfc08ff0e3782b7683", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name,
        message,
        _subject: `A reply from Tanvi · ${letter}`,
        _template: "table",
        _captcha: "false",
        _honey: ""
      }),
      signal: controller.signal
    });

    const raw = await upstream.text();
    let result;
    try { result = JSON.parse(raw); } catch { result = null; }

    if (!upstream.ok || !result || !(result.success === true || result.success === "true")) {
      const detail = result && result.message
        ? String(result.message)
        : `The reply service returned HTTP ${upstream.status || "an invalid response"}.`;
      return res.status(502).json({
        success: false,
        message: `The reply service couldn't accept this message. ${detail}`
      });
    }

    return res.status(200).json({ success: true, message: "Reply sent." });
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    return res.status(502).json({
      success: false,
      message: timedOut
        ? "The reply service took too long to respond. Please try again."
        : "Could not reach the reply service. Please check your connection and try again."
    });
  } finally {
    clearTimeout(timeout);
  }
};