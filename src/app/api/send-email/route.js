import { NextResponse } from 'next/server'

const RESEND_API_KEY = process.env.RESEND_API_KEY
const CONTACT_EMAIL = process.env.CONTACT_DESTINATION_EMAIL || 'info@magicmoving.co.ke'

function escapeHtml(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// ── Admin Notification Template (Sent to operations team) ──
function buildAdminEmailHtml({
  type,
  fullName,
  phone,
  email,
  service,
  moveSize,
  cbmVolume,
  pickupLocation,
  destLocation,
  moveDate,
  timeSlot,
  estimatedCost,
  extras,
  message,
  whatsappLink,
}) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0A0D14; color: #FFFFFF; padding: 32px 24px; border-radius: 16px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(255,255,255,0.12);">
      <!-- Header -->
      <div style="border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 20px; margin-bottom: 24px;">
        <div style="display: inline-block; background: #0180D4; color: #FFFFFF; font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 4px 10px; border-radius: 9999px; margin-bottom: 10px;">
          ${type}
        </div>
        <h1 style="color: #FFFFFF; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.02em;">
          MAGIC MOVERS KENYA
        </h1>
        <p style="color: #94A3B8; margin: 6px 0 0; font-size: 13.5px;">
          Online Relocation Lead &amp; Instant Dispatch Notification
        </p>
      </div>

      <!-- Customer Card -->
      <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <h2 style="color: #38BDF8; font-size: 17px; margin: 0 0 16px; font-weight: 600;">Customer Details</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 7px 0; color: #94A3B8; width: 36%;">Full Name:</td>
            <td style="padding: 7px 0; color: #FFFFFF; font-weight: 600;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 7px 0; color: #94A3B8;">Phone / WhatsApp:</td>
            <td style="padding: 7px 0;">
              <a href="${whatsappLink}" style="color: #25D366; font-weight: 700; text-decoration: none;">
                ${phone} 💬
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding: 7px 0; color: #94A3B8;">Email:</td>
            <td style="padding: 7px 0; color: #FFFFFF;">${email}</td>
          </tr>
        </table>
      </div>

      <!-- Move Details -->
      <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <h2 style="color: #38BDF8; font-size: 17px; margin: 0 0 16px; font-weight: 600;">Move Specifications</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          ${service ? `<tr><td style="padding: 7px 0; color: #94A3B8; width: 36%;">Service:</td><td style="padding: 7px 0; color: #FFFFFF; font-weight: 500;">${service}</td></tr>` : ''}
          ${moveSize ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Move Size:</td><td style="padding: 7px 0; color: #FFFFFF; font-weight: 500;">${moveSize}</td></tr>` : ''}
          ${cbmVolume ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Est. Volume:</td><td style="padding: 7px 0; color: #FFFFFF;">${cbmVolume} CBM</td></tr>` : ''}
          ${pickupLocation ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Pickup:</td><td style="padding: 7px 0; color: #FFFFFF;">${pickupLocation}</td></tr>` : ''}
          ${destLocation ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Destination:</td><td style="padding: 7px 0; color: #FFFFFF;">${destLocation}</td></tr>` : ''}
          ${moveDate ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Move Date:</td><td style="padding: 7px 0; color: #FFFFFF;">${moveDate}</td></tr>` : ''}
          ${timeSlot ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Time Slot:</td><td style="padding: 7px 0; color: #FFFFFF;">${timeSlot}</td></tr>` : ''}
          ${extras ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Extras:</td><td style="padding: 7px 0; color: #FFFFFF;">${extras}</td></tr>` : ''}
          ${estimatedCost ? `<tr><td style="padding: 7px 0; color: #94A3B8;">Estimated Quote:</td><td style="padding: 7px 0; color: #10B981; font-weight: 700; font-size: 16px;">${estimatedCost}</td></tr>` : ''}
          ${message ? `<tr><td style="padding: 7px 0; color: #94A3B8; vertical-align: top;">Notes / Message:</td><td style="padding: 7px 0; color: #E2E8F0; line-height: 1.5;">${message.replace(/\n/g, '<br/>')}</td></tr>` : ''}
        </table>
      </div>

      <!-- Direct Operations Action -->
      <div style="text-align: center; margin: 28px 0 16px;">
        <a href="${whatsappLink}" style="display: inline-block; background: #25D366; color: #FFFFFF; font-weight: 700; font-size: 15px; padding: 14px 28px; border-radius: 9999px; text-decoration: none; box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4);">
          Chat with ${fullName.split(' ')[0]} on WhatsApp
        </a>
      </div>

      <!-- Footer -->
      <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 18px; text-align: center; color: #64748B; font-size: 11.5px; line-height: 1.5;">
        Delivered via Magic Movers Resend Dispatch Engine<br/>
        Magic Movers Kenya · Community Center, Opp. Quickmart, Bumbani Rd, Nairobi · 24/7 Dispatch: +254 728 159 980
      </div>
    </div>
  `
}

// ── Client Confirmation Template (Inspired by user's design reference) ──
function buildClientConfirmationEmailHtml({
  fullName,
  phone,
  service,
  moveSize,
  cbmVolume,
  pickupLocation,
  destLocation,
  moveDate,
  timeSlot,
  estimatedCost,
  extras,
  message,
}) {
  const firstName = fullName && fullName !== 'Not Provided' ? fullName.split(' ')[0] : 'there'

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Booking Received - Magic Movers Kenya</title>
    </head>
    <body style="margin: 0; padding: 36px 14px; background-color: #EEF4FA; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
      <div style="max-width: 580px; margin: 0 auto; background: #FFFFFF; border-radius: 28px; overflow: hidden; box-shadow: 0 16px 40px rgba(7, 32, 66, 0.08);">
        
        <!-- Curved Blue Header (Matching User Inspo Design) -->
        <div style="background: #0180D4; padding: 48px 36px 42px; text-align: left; color: #FFFFFF;">
          <div style="display: inline-block; background: rgba(255,255,255,0.22); color: #FFFFFF; font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 5px 14px; border-radius: 9999px; letter-spacing: 0.06em; margin-bottom: 18px;">
            Booking Received
          </div>
          <h1 style="margin: 0 0 12px; font-size: 34px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.15; color: #FFFFFF;">
            Hello ${firstName}
          </h1>
          <p style="margin: 0; font-size: 15px; line-height: 1.55; color: rgba(255, 255, 255, 0.94); font-weight: 400; max-width: 460px;">
            We have received your relocation details. Our dedicated Nairobi operations team is reviewing your schedule and preparing your custom moving plan.
          </p>
        </div>

        <!-- Main Body Content -->
        <div style="padding: 38px 36px 30px;">
          
          <!-- Section 1: Ready to Help / What to Expect -->
          <h2 style="font-size: 19px; font-weight: 700; color: #072042; margin: 0 0 18px; letter-spacing: -0.01em;">
            What happens next:
          </h2>
          
          <div style="margin-bottom: 30px;">
            <div style="display: flex; margin-bottom: 16px;">
              <span style="color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1;">•</span>
              <p style="margin: 0; font-size: 14.5px; line-height: 1.55; color: #334155;">
                <strong style="color: #072042;">Dedicated Move Coordinator:</strong> We assign a professional coordinator to confirm your inventory, elevator/parking access, and packaging requirements.
              </p>
            </div>
            
            <div style="display: flex; margin-bottom: 16px;">
              <span style="color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1;">•</span>
              <p style="margin: 0; font-size: 14.5px; line-height: 1.55; color: #334155;">
                <strong style="color: #072042;">Binding Upfront Pricing:</strong> You get a clear, transparent quote with zero surprise staircase fees or hidden moving-day surcharges.
              </p>
            </div>
            
            <div style="display: flex;">
              <span style="color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1;">•</span>
              <p style="margin: 0; font-size: 14.5px; line-height: 1.55; color: #334155;">
                <strong style="color: #072042;">White-Glove Preparation:</strong> Our certified moving crew arrives with double-walled boxes, wardrobe hanging cartons, bubble wrap, and quilted furniture blankets.
              </p>
            </div>
          </div>

          <!-- Section 2: Booking Summary Pill Card -->
          <div style="background: #F0F7FF; border: 1px solid #D6E8FA; border-radius: 18px; padding: 22px 24px; margin-bottom: 32px;">
            <h3 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #0180D4; margin: 0 0 14px;">
              Your Move Overview
            </h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 13.5px;">
              ${service ? `<tr><td style="padding: 6px 0; color: #64748B; width: 36%;">Service:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${service}</td></tr>` : ''}
              ${moveSize ? `<tr><td style="padding: 6px 0; color: #64748B;">Move Size:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${moveSize}</td></tr>` : ''}
              ${cbmVolume ? `<tr><td style="padding: 6px 0; color: #64748B;">Est. Volume:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${cbmVolume} CBM</td></tr>` : ''}
              ${pickupLocation ? `<tr><td style="padding: 6px 0; color: #64748B;">Pickup Location:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${pickupLocation}</td></tr>` : ''}
              ${destLocation ? `<tr><td style="padding: 6px 0; color: #64748B;">Delivery Location:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${destLocation}</td></tr>` : ''}
              ${moveDate ? `<tr><td style="padding: 6px 0; color: #64748B;">Scheduled Date:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${moveDate} ${timeSlot ? `(${timeSlot})` : ''}</td></tr>` : ''}
              ${extras ? `<tr><td style="padding: 6px 0; color: #64748B;">Packing Extras:</td><td style="padding: 6px 0; color: #072042; font-weight: 600;">${extras}</td></tr>` : ''}
              ${estimatedCost ? `<tr><td style="padding: 6px 0; color: #64748B;">Est. Price:</td><td style="padding: 6px 0; color: #059669; font-weight: 700; font-size: 14.5px;">${estimatedCost}</td></tr>` : ''}
              ${message ? `<tr><td style="padding: 6px 0; color: #64748B; vertical-align: top;">Special Notes:</td><td style="padding: 6px 0; color: #334155; line-height: 1.5;">${message.replace(/\n/g, '<br/>')}</td></tr>` : ''}
            </table>
          </div>

          <!-- Section 3: Why Moving With Us is Effortless -->
          <h2 style="font-size: 19px; font-weight: 700; color: #072042; margin: 0 0 18px; letter-spacing: -0.01em;">
            Why moving with us is smooth &amp; dependable:
          </h2>
          
          <div style="margin-bottom: 34px;">
            <div style="display: flex; margin-bottom: 14px;">
              <span style="color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1;">•</span>
              <p style="margin: 0; font-size: 14.5px; line-height: 1.5; color: #334155;">
                <strong>100% Goods-in-Transit Protection:</strong> Every single item is protected by comprehensive transit insurance from load to room setup.
              </p>
            </div>
            <div style="display: flex; margin-bottom: 14px;">
              <span style="color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1;">•</span>
              <p style="margin: 0; font-size: 14.5px; line-height: 1.5; color: #334155;">
                <strong>Full Disassembly &amp; Assembly:</strong> We assemble beds, mount TVs, position sofas, and unpack kitchenware into your designated cupboards.
              </p>
            </div>
            <div style="display: flex;">
              <span style="color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1;">•</span>
              <p style="margin: 0; font-size: 14.5px; line-height: 1.5; color: #334155;">
                <strong>Punctual &amp; Courteous:</strong> 98% verified on-time arrival rate with background-checked, polite moving professionals.
              </p>
            </div>
          </div>

          <!-- Primary CTA Button -->
          <div style="text-align: center; margin: 28px 0 20px;">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: separate; margin: 0 auto; max-width: 440px;">
              <tr>
                <td align="center" bgcolor="#0180D4" style="background-color: #0180D4; border-radius: 12px; text-align: center; padding: 0;">
                  <a href="mailto:info@magicmoving.co.ke" style="display: block; width: 100%; box-sizing: border-box; background-color: #0180D4; color: #FFFFFF !important; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15.5px; font-weight: 700; padding: 15px 24px; text-decoration: none !important; text-align: center; border-radius: 12px; line-height: 1.25;">
                    <font color="#FFFFFF" style="color: #FFFFFF !important;"><span style="color: #FFFFFF !important; text-decoration: none !important; font-weight: 700; font-size: 15.5px;">Contact Move Coordinator &rarr;</span></font>
                  </a>
                </td>
              </tr>
            </table>
          </div>

          <p style="text-align: center; margin: 0; font-size: 13.5px; color: #64748B;">
            Need immediate help or urgent schedule adjustments? Call us 24/7 at <strong style="color: #072042;">+254 728 159 980</strong>
          </p>
        </div>

        <!-- Clean Grounded Footer -->
        <div style="padding: 24px 36px 30px; background: #F8FAFC; border-top: 1px solid #E2E8F0; text-align: center; color: #64748B; font-size: 12px; line-height: 1.6;">
          <strong style="color: #072042;">Magic Movers Kenya</strong> · Premier Moving &amp; Storage Solutions<br/>
          Community Center, Opp. Quickmart, Bumbani Rd, Nairobi · Phone: +254 728 159 980 · Email: info@magicmoving.co.ke<br/>
          <span style="font-size: 11px; color: #94A3B8;">&copy; ${new Date().getFullYear()} Magic Movers Kenya. All rights reserved.</span>
        </div>
      </div>
    </body>
    </html>
  `
}

export async function POST(request) {
  try {
    if (!RESEND_API_KEY) {
      console.warn('RESEND_API_KEY environment variable is not set.')
      return NextResponse.json(
        { error: 'Email service is not configured. Please set RESEND_API_KEY.' },
        { status: 503 }
      )
    }

    const data = await request.json()

    // Sanitize all incoming fields to prevent HTML injection
    const rawType = String(data.type || 'Quote Request').slice(0, 100)
    const rawFullName = String(data.fullName || 'Not Provided').slice(0, 150)
    const rawPhone = String(data.phone || 'Not Provided').slice(0, 50)
    const rawEmail = String(data.email || 'Not Provided').slice(0, 120)
    const rawService = String(data.service || 'Residential Moving').slice(0, 100)
    const rawMoveSize = String(data.moveSize || '').slice(0, 100)
    const rawCbm = String(data.cbmVolume || '').slice(0, 50)
    const rawPickup = String(data.pickupLocation || '').slice(0, 200)
    const rawDest = String(data.destLocation || '').slice(0, 200)
    const rawDate = String(data.moveDate || '').slice(0, 50)
    const rawTimeSlot = String(data.timeSlot || '').slice(0, 50)
    const rawCost = String(data.estimatedCost || '').slice(0, 50)
    const rawExtras = String(data.extras || '').slice(0, 300)
    const rawMessage = String(data.message || '').slice(0, 2000)

    const type = escapeHtml(rawType)
    const fullName = escapeHtml(rawFullName)
    const phone = escapeHtml(rawPhone)
    const email = escapeHtml(rawEmail)
    const service = escapeHtml(rawService)
    const moveSize = escapeHtml(rawMoveSize)
    const cbmVolume = escapeHtml(rawCbm)
    const pickupLocation = escapeHtml(rawPickup)
    const destLocation = escapeHtml(rawDest)
    const moveDate = escapeHtml(rawDate)
    const timeSlot = escapeHtml(rawTimeSlot)
    const estimatedCost = escapeHtml(rawCost)
    const extras = escapeHtml(rawExtras)
    const message = escapeHtml(rawMessage)

    const cleanPhone = phone.replace(/[^0-9+]/g, '')
    const whatsappLink = `https://wa.me/${cleanPhone.replace('+', '')}`

    const adminHtml = buildAdminEmailHtml({
      type,
      fullName,
      phone,
      email,
      service,
      moveSize,
      cbmVolume,
      pickupLocation,
      destLocation,
      moveDate,
      timeSlot,
      estimatedCost,
      extras,
      message,
      whatsappLink,
    })

    const isValidClientEmail = Boolean(
      email &&
      email !== 'Not Provided' &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    )

    // 1. Dispatch Notification to Operations / Admin Team
    const adminRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Magic Movers <quotes@magicmoving.co.ke>',
        to: [CONTACT_EMAIL, 'pancrasiom2@gmail.com'],
        reply_to: isValidClientEmail ? email : undefined,
        subject: `[New Lead] ${type}: ${fullName} - ${phone}`,
        html: adminHtml,
      }),
    })

    const adminData = await adminRes.json()

    if (!adminRes.ok) {
      console.warn('Resend admin dispatch error:', adminData)
      return NextResponse.json(
        {
          success: false,
          error: adminData.message || 'Failed to dispatch email via Resend',
        },
        { status: adminRes.status }
      )
    }

    // 2. Dispatch Confirmation to Client (if valid email provided)
    let clientEmailSent = false
    let clientEmailId = null
    if (isValidClientEmail) {
      try {
        const clientHtml = buildClientConfirmationEmailHtml({
          fullName,
          phone,
          service,
          moveSize,
          cbmVolume,
          pickupLocation,
          destLocation,
          moveDate,
          timeSlot,
          estimatedCost,
          extras,
          message,
        })

        const clientRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Magic Movers <quotes@magicmoving.co.ke>',
            to: [email],
            reply_to: 'info@magicmoving.co.ke',
            subject: `Your Move Summary & Booking Confirmation - Magic Movers Kenya`,
            html: clientHtml,
          }),
        })

        const clientData = await clientRes.json()
        if (clientRes.ok) {
          clientEmailSent = true
          clientEmailId = clientData.id
        } else {
          console.warn('Client confirmation dispatch warning:', clientData)
        }
      } catch (clientErr) {
        console.warn('Error dispatching client confirmation:', clientErr)
      }
    }

    return NextResponse.json({
      success: true,
      adminEmailId: adminData.id,
      clientEmailSent,
      clientEmailId,
      message: 'Inquiry dispatched to operations team and client confirmation sent.',
    })
  } catch (error) {
    console.error('Error in send-email route:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
