// Usage: router.post('/', validate(zodSchema), handler)
// On success req.body holds only the fields named in the schema.
module.exports = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    return res.status(400).json({
      error: 'Invalid input',
      fields: result.error.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message })),
    });
  }
  req.body = result.data;
  next();
};
