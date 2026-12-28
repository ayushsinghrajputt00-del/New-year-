export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }
  const { name = "Tanvi", message = "", letter = "", _honey = "" } = req.body || {};
  if (_honey) return res.status(200).json({ success: true });
  const cleanName = String(name).trim().slice(0, 60) || "Tanvi";
  const cleanMessage = String(message).trim().slice(0, 3000);
  const cleanLetter = String(letter).trim().slice(0, 120);
  if (!cleanMessage || !cleanLetter) {
    return res.status(400).json({ success: false, message: "A letter and reply are required." });
  }
  const destination = process.env.REPLY_FORM_TOKEN;
  if (!destination) {
    return res.status(503).json({ success: false, message: "Reply delivery is not configured." });
  }
  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(destination)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json", "Origin": "https://little-box-of-us-github.vercel.app", "Referer": "https://little-box-of-us-github.vercel.app/" },
      body: JSON.stringify({
        name: cleanName,
        email: "website-reply@little-box-of-us.vercel.app",
        message: cleanMessage,
        _subject: `A reply from Tanvi · ${cleanLetter}`,
        _template: "table",
        _captcha: "false"
      })
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok || result.success === "false" || result.success === false) {
      console.error("FormSubmit rejected reply:", upstream.status, result);
      return res.status(502).json({ success: false, message: result.message || "The email service did not accept the reply." });
    }
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Reply delivery error:", error);
    return res.status(502).json({ success: false, message: "Reply delivery is temporarily unavailable." });
  }
}
