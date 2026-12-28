// Vercel serverless function. Set RESEND_API_KEY and CONTACT_TO in Vercel.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({error:"Method not allowed."});
  const {name, phone, email, message} = req.body || {};
  if (![name, phone, email, message].every(v => typeof v === "string" && v.trim()))
    return res.status(400).json({error:"Please complete all fields."});
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email))
    return res.status(400).json({error:"Please enter a valid email address."});
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM || "Cactus LeadGen Pro <onboarding@resend.dev>";
  if (!key || !to) return res.status(503).json({error:"The contact form is not connected yet. Please try again later."});
  try {
    const r = await fetch("https://api.resend.com/emails", {method:"POST",
      headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({from,to:[to],reply_to:email,subject:`Website inquiry from ${name}`,
        text:`Name: ${name}\\nPhone: ${phone}\\nEmail: ${email}\\n\\nMessage:\\n${message}`})});
    if (!r.ok) return res.status(502).json({error:"We couldn't send your message right now. Please try again later."});
    return res.status(200).json({success:true});
  } catch(e) { console.error(e); return res.status(500).json({error:"Something went wrong. Please try again."}); }
}
