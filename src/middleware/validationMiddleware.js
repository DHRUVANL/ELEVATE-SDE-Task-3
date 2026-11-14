function validateApplicationRequest(req, res, next) {
  const { name, phone, gender, city, state } = req.body || {};
  const errors = [];

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.push('Field "name" is required and cannot be empty.');
  }

  if (!phone || typeof phone !== 'string' || !phone.trim()) {
    errors.push('Field "phone" is required and cannot be empty.');
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(phone.trim())) {
    errors.push('Field "phone" must be a valid phone number (7-15 digits).');
  }

  if (!gender || typeof gender !== 'string' || !gender.trim()) {
    errors.push('Field "gender" is required and cannot be empty.');
  }

  if (!city || typeof city !== 'string' || !city.trim()) {
    errors.push('Field "city" is required and cannot be empty.');
  }

  if (!state || typeof state !== 'string' || !state.trim()) {
    errors.push('Field "state" is required and cannot be empty.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  // Normalize trimmed values
  req.body.name = name.trim();
  req.body.phone = phone.trim();
  req.body.gender = gender.trim();
  req.body.city = city.trim();
  req.body.state = state.trim();

  next();
}

function validateAdminLogin(req, res, next) {
  const { username, password } = req.body || {};
  const errors = [];

  if (!username || typeof username !== 'string' || !username.trim()) {
    errors.push('Field "username" is required.');
  }

  if (!password || typeof password !== 'string' || !password.trim()) {
    errors.push('Field "password" is required.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  req.body.username = username.trim();
  next();
}

module.exports = {
  validateApplicationRequest,
  validateAdminLogin
};
