// // Email sending using EmailJS (no backend)
// // Install EmailJS SDK in your project:
// // npm install @emailjs/browser

// import emailjs from '@emailjs/browser';

// export function sendEmail(htmlContent) {
//   const serviceId = "YOUR_SERVICE_ID";
//   const templateId = "YOUR_TEMPLATE_ID";
//   const publicKey = "YOUR_PUBLIC_KEY";

//   const templateParams = {
//     message_html: htmlContent,
//   };

//   return emailjs.send(serviceId, templateId, templateParams, publicKey);
// }

// // Example usage:
// // sendEmail('<h1>Hello World</h1>').then(() => alert('Sent!'));
