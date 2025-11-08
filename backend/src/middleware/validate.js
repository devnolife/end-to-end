async function validate(schema, property = 'body') {
  return async (req, res, next) => {
    try {
      const value = await schema.validateAsync(req[property], {
        abortEarly: false,
        stripUnknown: true,
      });
      req[property] = value;
      next();
    } catch (err) {
      const messages = err?.details?.map(d => d.message) || ['Invalid request'];
      return res.status(400).json({ errors: messages });
    }
  };
}

module.exports = { validate };


