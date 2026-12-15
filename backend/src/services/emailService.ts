import emailTransporter from "../config/email";

// Order confirmation email data
interface OrderEmailData {
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: {
    title: string;
    format: string;
    quantity: number;
    unitFee: number;
  }[];
  totalFee: number;
  orderDate: Date;
  dueDate: Date;
}

// Send order confirmation email
export const sendOrderConfirmationEmail = async (
  orderData: OrderEmailData,
): Promise<void> => {
  const itemHTML = orderData.items
    .map(
      (item) => `
        <tr>
          <td>${item.title}</td>
          <td>${item.format}</td>
          <td>${item.quantity}</td>
          <td>Rs. ${item.unitFee * item.quantity}</td>
        </tr>`,
    )
    .join("");

  await emailTransporter.sendMail({
    from: process.env.EMAIL_USER,
    to: orderData.customerEmail,
    subject: `Order Confirmation - ${orderData.orderId}`,
    html: `
      <h2>Order Confirmation</h2>
      <p>Dear ${orderData.customerName},</p>
      <p>Your book rental order has been placed successfully.</p>
      <p><strong>Order ID:</strong> ${orderData.orderId}</p>
      <table border="1" cellpadding="7" cellspacing="0">
        <thead>
          <tr>
            <th>Book</th>
            <th>Format</th>
            <th>Quantity</th>
            <th>Rental Fee</th>
          </tr>
        </thead>
        <tbody>
          ${itemHTML}
        </tbody>
      </table>
      <h3>Total Fee: Rs. ${orderData.totalFee}</h3>
      <p><strong>Order Date:</strong> ${orderData.orderDate.toDateString()}</p>
      <p><strong>Due Date:</strong> ${orderData.dueDate.toDateString()}</p>
      <p>Thank you for using our Library Rental System!</p>
    `,
  });
};

// Send email verification OTP
export const sendEmailVerificationOTP = async (
  email: string,
  otp: string,
): Promise<void> => {
  await emailTransporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Email Verification - Library Rental System",
    text: `Your email verification OTP is ${otp}. It will expire in 5 minutes.`,
    html: `
      <h2>Email Verification</h2>
      <p>Thank you for registering with our Library Rental System.</p>
      <p>Use the following OTP to verify your email address:</p>
      <h1 style="letter-spacing: 8px;">${otp}</h1>
      <p>This OTP will expire in <strong>5 minutes</strong>.</p>
      <p>If you did not request this, please ignore this email.</p>
    `,
  });
};
