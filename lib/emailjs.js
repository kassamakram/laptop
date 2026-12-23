import emailjs from '@emailjs/browser';

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_f9i7pii';
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_ujsfcpj';
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'vi4uTr8EXMriYKnZS';

emailjs.init(PUBLIC_KEY);

export function sendWebsiteForm(formName, form) {
  const data = new FormData(form);
  const fields = [];

  data.forEach((value, key) => {
    if (String(value).trim()) fields.push(`${key}: ${String(value).trim()}`);
  });

  const name = data.get('name') || data.get('fullName') || data.get('full_name') || 'Website visitor';
  const email = data.get('email') || data.get('from_email') || '';
  const subject = `${formName} form submission`;
  const message = [
    `Form: ${formName}`,
    `Page: ${typeof window !== 'undefined' ? window.location.href : ''}`,
    '',
    ...fields,
  ].join('\n');

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    name: String(name),
    email: String(email),
    from_name: String(name),
    from_email: String(email),
    reply_to: String(email),
    subject,
    message,
    form_name: formName,
    page_url: typeof window !== 'undefined' ? window.location.href : '',
  });
}
