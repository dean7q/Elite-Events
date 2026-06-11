const Inquiry = require("../models/inquiryModel");
const nodemailer = require("nodemailer");

// --- PHASE 2: AUTOMATED EMAIL HELPER (100% FREE DEVELOPER SENDER) ---
const sendConfirmationEmail = async (bookingData) => {
  try {
    let testAccount = await nodemailer.createTestAccount();

    let transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, 
      auth: {
        user: testAccount.user, 
        pass: testAccount.pass, 
      },
    });

    const mailOptions = {
      from: '"Elite Events Team" <no-reply@eliteevents.com>',
      to: bookingData.email,
      subject: `✨ Booking Registration Complete - Ref: #${String(bookingData._id).slice(-6).toUpperCase()}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
          <div style="background-color: #34699c; padding: 30px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 26px; letter-spacing: 1px;">ELITE EVENTS</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.8; font-size: 14px;">Your Premium Event Planner</p>
          </div>
          <div style="padding: 30px; background-color: #ffffff; color: #334155;">
            <h2 style="color: #34699c; margin-top: 0;">Hello ${bookingData.name},</h2>
            <p style="font-size: 15px; line-height: 1.6;">Thank you for registering your interest with Elite Events! We have safely recorded your conceptual layout parameters inside our central booking queue database system.</p>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #34699c;">
              <h3 style="margin-top: 0; color: #1e293b; font-size: 16px;">📋 Summary of Requested Event Blueprint:</h3>
              <table style="width: 100%; font-size: 14px; border-collapse: collapse;">
                <tr><td style="padding: 6px 0; color: #64748b; width: 40%;"><strong>Location (District):</strong></td><td style="color: #1e293b;">${bookingData.district}</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;"><strong>Guest Volume:</strong></td><td style="color: #1e293b;">${bookingData.guestCount} attendees</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;"><strong>Maximum Budget:</strong></td><td style="color: #1e293b;">₹${Number(bookingData.maxBudget).toLocaleString('en-IN')}</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;"><strong>Timing Window:</strong></td><td style="color: #1e293b;">${bookingData.timeOfDay} Section</td></tr>
              </table>
            </div>

            <p style="font-size: 14px; color: #64748b; line-height: 1.5;">Our execution leads are evaluating your parameters. We will keep you updated via your personal dashboard profile route tracking updates.</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 30px 0;" />
            <p style="font-size: 12px; color: #94a3b8; text-align: center; margin: 0;">&copy; 2026 Elite Events Management Inc. All Rights Reserved.</p>
          </div>
        </div>
      `
    };

    let info = await transporter.sendMail(mailOptions);
    console.log(`\n✉️  [Nodemailer] Confirmation Sent to ${bookingData.email}`);
    console.log(`🔗 [Nodemailer Preview URL]: ${nodemailer.getTestMessageUrl(info)}\n`);

  } catch (error) {
    console.error("Nodemailer failed silently to prevent system crashes:", error.message);
  }
};


// --- EXPORTS CONTROLLER OPERATIONS ---

// 1. CREATE INQUIRY: Saves with default status "New"
exports.createInquiry = async (req, res) => {
  try {
    const newInquiry = new Inquiry({
      ...req.body,
      status: "New" // Force default status loop integration
    });
    await newInquiry.save();

    sendConfirmationEmail(newInquiry);

    res.status(201).json({ message: "Inquiry saved successfully!", data: newInquiry });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. GET INQUIRIES: Sorted by newest first
exports.getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find()
      .populate("category", "name")
      .populate("eventType", "name")
      .sort({ createdAt: -1 }); // Newest always at the top!

    res.status(200).json(inquiries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. UPDATE STATUS: For approving/rejecting pipelines
exports.updateInquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // Expects 'Approved' or 'Rejected'
    
    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("category", "name").populate("eventType", "name");

    res.status(200).json(updatedInquiry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. DELETE INQUIRY
exports.deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    await Inquiry.findByIdAndDelete(id);
    res.status(200).json({ message: "Inquiry deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5. UPDATE DETAILS
exports.updateInquiryDetails = async (req, res) => {
  try {
    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("category", "name").populate("eventType", "name");

    res.status(200).json(updatedInquiry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};