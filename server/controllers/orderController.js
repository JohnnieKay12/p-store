const nodemailer = require('nodemailer');
const PRODUCTS_CATALOG = require('../config/product');

const formatCurrency = (amount) => {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
};

const escapeHtml = (str = '') => {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

const generateOrderReference = () => {
  const timestampPart = Date.now().toString().slice(-4);
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `PST-${timestampPart}${randomPart}`;
};

const createTransporter = () => {
  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error('Gmail SMTP credentials are not configured on the server.');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD,
    },
  });
};

const createOrder = async (req, res) => {
  try {
    const {
      productId,
      packageId,
      quantity,
      fullName,
      email,
      phone,
      whatsapp,
      state,
      city,
      address,
      additionalInfo,
    } = req.body;

    // 1. Validate required fields
    const errors = [];

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      errors.push('Full Name is required.');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      errors.push('A valid Email Address is required.');
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      errors.push('A valid Phone Number is required.');
    }

    if (!state || typeof state !== 'string' || state.trim().length < 2) {
      errors.push('State is required.');
    }

    if (!city || typeof city !== 'string' || city.trim().length < 2) {
      errors.push('City is required.');
    }

    if (!address || typeof address !== 'string' || address.trim().length < 5) {
      errors.push('Full Delivery Address is required.');
    }

    const parsedQuantity = Number(quantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 1 || parsedQuantity > 20) {
      errors.push('Quantity must be a whole number between 1 and 20.');
    }

    // 2. Verify product and package against trusted catalog
    const product = PRODUCTS_CATALOG[productId];
    if (!product) {
      errors.push('Invalid product selected.');
    }

    const selectedPackage = product ? product.packages[packageId] : null;
    if (!selectedPackage) {
      errors.push('Invalid product package selected.');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    // 3. Calculate order total on the server
    const unitPrice = selectedPackage.unitPrice;
    const totalAmount = unitPrice * parsedQuantity;
    const orderReference = generateOrderReference();
    const submittedAt = new Date().toISOString();
    const formattedDate = new Date(submittedAt).toLocaleString('en-NG', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Africa/Lagos',
    });

    const businessEmail = process.env.BUSINESS_EMAIL || process.env.GMAIL_USER;
    if (!businessEmail) {
      return res.status(500).json({
        success: false,
        message: 'Order destination email is not configured.',
      });
    }

    // 4. Build professional HTML email
    const htmlEmail = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>New P-STORES Order - ${escapeHtml(orderReference)}</title>
      </head>
      <body style="margin:0; padding:0; background-color:#f4f6f9; font-family: Arial, Helvetica, sans-serif; color:#1f2937;">
        <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
                <!-- Header -->
                <tr>
                  <td style="background:#0f172a; padding:24px 28px; text-align:left;">
                    <h1 style="margin:0; font-size:22px; letter-spacing:1px; color:#ffffff;">P-STORES</h1>
                    <p style="margin:6px 0 0; font-size:13px; color:#94a3b8;">New Customer Order Notification</p>
                  </td>
                </tr>

                <!-- Order Highlight -->
                <tr>
                  <td style="padding:24px 28px 12px;">
                    <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:16px;">
                      <p style="margin:0; font-size:13px; color:#166534; font-weight:bold;">ORDER REFERENCE: ${escapeHtml(orderReference)}</p>
                      <p style="margin:6px 0 0; font-size:20px; color:#14532d; font-weight:bold;">Total Amount: ${formatCurrency(totalAmount)}</p>
                      <p style="margin:6px 0 0; font-size:12px; color:#15803d;">Submitted on ${escapeHtml(formattedDate)}</p>
                    </div>
                  </td>
                </tr>

                <!-- Product Details -->
                <tr>
                  <td style="padding:12px 28px;">
                    <h2 style="margin:0 0 12px; font-size:16px; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:8px;">Order Summary</h2>
                    <table width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;">
                      <tr>
                        <td width="40%" style="color:#64748b;">Product:</td>
                        <td style="font-weight:bold; color:#0f172a;">${escapeHtml(product.name)} (${escapeHtml(product.category)})</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">Selected Package:</td>
                        <td style="font-weight:bold; color:#0f172a;">${escapeHtml(selectedPackage.name)}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">Quantity:</td>
                        <td style="font-weight:bold; color:#0f172a;">${parsedQuantity}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">Unit Package Price:</td>
                        <td style="color:#0f172a;">${formatCurrency(unitPrice)}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">Total Order Amount:</td>
                        <td style="font-weight:bold; color:#0f766e; font-size:16px;">${formatCurrency(totalAmount)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Customer Details -->
                <tr>
                  <td style="padding:12px 28px 24px;">
                    <h2 style="margin:0 0 12px; font-size:16px; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:8px;">Customer &amp; Delivery Information</h2>
                    <table width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;">
                      <tr>
                        <td width="40%" style="color:#64748b;">Full Name:</td>
                        <td style="font-weight:bold; color:#0f172a;">${escapeHtml(fullName.trim())}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">Email Address:</td>
                        <td style="color:#0f172a;">${escapeHtml(email.trim())}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">Phone Number:</td>
                        <td style="font-weight:bold; color:#0f172a;">${escapeHtml(phone.trim())}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">WhatsApp Number:</td>
                        <td style="color:#0f172a;">${whatsapp && whatsapp.trim() ? escapeHtml(whatsapp.trim()) : 'Not provided'}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">State:</td>
                        <td style="color:#0f172a;">${escapeHtml(state.trim())}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b;">City:</td>
                        <td style="color:#0f172a;">${escapeHtml(city.trim())}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b; vertical-align:top;">Delivery Address:</td>
                        <td style="color:#0f172a;">${escapeHtml(address.trim())}</td>
                      </tr>
                      <tr>
                        <td style="color:#64748b; vertical-align:top;">Additional Info:</td>
                        <td style="color:#0f172a;">${additionalInfo && additionalInfo.trim() ? escapeHtml(additionalInfo.trim()) : 'None'}</td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background:#f8fafc; padding:16px 28px; text-align:center; font-size:12px; color:#64748b; border-top:1px solid #e2e8f0;">
                    This automated notification was sent by P-STORES Order Processing System.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    // 5. Send email via Nodemailer (Gmail SMTP)
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"P-STORES Orders" <${process.env.GMAIL_USER}>`,
      to: businessEmail,
      replyTo: email.trim(),
      subject: `New Order [${orderReference}] - ${product.name} (${selectedPackage.name})`,
      html: htmlEmail,
    });

    // 6. Return success only after email is accepted
    return res.status(201).json({
      success: true,
      message: 'Order submitted successfully.',
      order: {
        orderReference,
        productName: product.name,
        packageName: selectedPackage.name,
        quantity: parsedQuantity,
        unitPrice,
        totalAmount,
        customerName: fullName.trim(),
        submittedAt,
      },
    });
  } catch (error) {
    console.error('Order processing error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to process your order right now. Please try again shortly.',
    });
  }
};

module.exports = { createOrder };