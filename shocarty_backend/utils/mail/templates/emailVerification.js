export const emailVerification = (otp) => {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Email Verification</title>
</head>
<body>
<h2>Shocarty</h2>
<p>Your OTP is: <strong>${otp}</strong></p>
<p>This OTP is valid for 5 minutes.</p>
</body>
</html>`;
};
