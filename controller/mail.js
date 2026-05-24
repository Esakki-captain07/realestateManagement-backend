import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    },
})

export const sendEnquiryMail = async ({ to, buyerName, buyerPhone, buyerMessage, propertyTitle, propertyCity }) => {
    await transporter.sendMail({
        from:    `"Estate Management" <${process.env.MAIL_USER}>`,
        to,
        subject: `New Enquiry for "${propertyTitle}"`,
        html: `
            <div style="font-family:sans-serif;max-width:520px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">

                <div style="background:#111827;padding:24px 28px">
                    <h2 style="color:white;margin:0;font-size:18px">New Property Enquiry</h2>
                    <p style="color:#9ca3af;margin:6px 0 0;font-size:13px">Someone is interested in your listing</p>
                </div>

                <div style="padding:28px">

                    <div style="background:#f9fafb;border-radius:10px;padding:16px 20px;margin-bottom:20px">
                        <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.05em">Property</p>
                        <p style="margin:0;font-size:15px;font-weight:600;color:#111827">${propertyTitle}</p>
                        <p style="margin:4px 0 0;font-size:13px;color:#6b7280">${propertyCity}</p>
                    </div>

                    <p style="font-size:13px;font-weight:600;color:#374151;margin-bottom:12px">Buyer Details</p>

                    <table style="width:100%;border-collapse:collapse">
                        <tr>
                            <td style="padding:8px 0;font-size:13px;color:#6b7280;width:100px">Name</td>
                            <td style="padding:8px 0;font-size:13px;font-weight:500;color:#111827">${buyerName}</td>
                        </tr>
                        <tr>
                            <td style="padding:8px 0;font-size:13px;color:#6b7280">Phone</td>
                            <td style="padding:8px 0;font-size:13px;font-weight:500;color:#111827">
                                <a href="tel:${buyerPhone}" style="color:#2563eb;text-decoration:none">${buyerPhone}</a>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding:8px 0;font-size:13px;color:#6b7280;vertical-align:top">Message</td>
                            <td style="padding:8px 0;font-size:13px;color:#374151">${buyerMessage}</td>
                        </tr>
                    </table>

                    <div style="margin-top:24px;padding-top:20px;border-top:1px solid #f3f4f6">
                        <p style="margin:0;font-size:12px;color:#9ca3af">
                            This enquiry was sent via Estate Management. Please respond to the buyer directly.
                        </p>
                    </div>

                </div>
            </div>
        `,
    })
}

export const sendSellerApprovedMail = async ({ to, userName }) => {
    await transporter.sendMail({
        from:    `"Estate Management" <${process.env.MAIL_USER}>`,
        to,
        subject: "Your Seller Account has been Approved!",
        html: `
            <div style="font-family:sans-serif;max-width:520px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">

                <div style="background:#111827;padding:24px 28px">
                    <h2 style="color:white;margin:0;font-size:18px">Seller Account Approved</h2>
                    <p style="color:#9ca3af;margin:6px 0 0;font-size:13px">Estate Management</p>
                </div>

                <div style="padding:28px">
                    <p style="font-size:15px;color:#111827;margin:0 0 12px">Hi <strong>${userName}</strong>,</p>
                    <p style="font-size:14px;color:#374151;line-height:1.7;margin:0 0 20px">
                        Great news! Your seller account has been <strong style="color:#16a34a">approved</strong> by our admin team.
                        You can now post properties and start reaching buyers directly.
                    </p>

                    <a href="${process.env.FRONTEND_URL}/create-property"
                        style="display:inline-block;background:#2563eb;color:white;padding:12px 24px;border-radius:10px;text-decoration:none;font-size:14px;font-weight:600">
                        Post Your First Property
                    </a>

                    <div style="margin-top:24px;padding-top:20px;border-top:1px solid #f3f4f6">
                        <p style="margin:0;font-size:12px;color:#9ca3af">
                            If you have any questions, contact us at ${process.env.MAIL_USER}
                        </p>
                    </div>
                </div>
            </div>
        `,
    })
}

export const sendSellerRejectedMail = async ({ to, userName }) => {
    await transporter.sendMail({
        from:    `"Estate Management" <${process.env.MAIL_USER}>`,
        to,
        subject: "Update on your Seller Verification",
        html: `
            <div style="font-family:sans-serif;max-width:520px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">

                <div style="background:#111827;padding:24px 28px">
                    <h2 style="color:white;margin:0;font-size:18px">Seller Verification Update</h2>
                    <p style="color:#9ca3af;margin:6px 0 0;font-size:13px">Estate Management</p>
                </div>

                <div style="padding:28px">
                    <p style="font-size:15px;color:#111827;margin:0 0 12px">Hi <strong>${userName}</strong>,</p>
                    <p style="font-size:14px;color:#374151;line-height:1.7;margin:0 0 20px">
                        We reviewed your seller verification request and unfortunately we were unable to approve it at this time.
                        This may be due to incomplete or incorrect details submitted.
                    </p>
                    <p style="font-size:14px;color:#374151;line-height:1.7;margin:0 0 20px">
                        You can re-submit your verification with accurate details.
                    </p>

                    <a href="${process.env.FRONTEND_URL}/create-property"
                        style="display:inline-block;background:#111827;color:white;padding:12px 24px;border-radius:10px;text-decoration:none;font-size:14px;font-weight:600">
                        Re-submit Verification
                    </a>

                    <div style="margin-top:24px;padding-top:20px;border-top:1px solid #f3f4f6">
                        <p style="margin:0;font-size:12px;color:#9ca3af">
                            For assistance, contact us at ${process.env.MAIL_USER}
                        </p>
                    </div>
                </div>
            </div>
        `,
    })
}