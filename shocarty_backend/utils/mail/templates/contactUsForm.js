export const contactUsForm = (
  email,
  firstName,
  lastName,
  contactNumber,
  message,
) => {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Document</title>
</head>
<body>
<h2>New Contact Message - Shocarty</h2>
<p><strong>Name:</strong> ${firstName} ${lastName}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>Contact Number:</strong> ${contactNumber}</p>
<h3>Message</h3>
<p>${message}</p>
</body>
</html>`;
};
