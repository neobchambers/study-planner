export default function validateId(req, res, next) {
  const id = req.params.id;

  // Check if ID is a valid positive integer
  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({
      message: "Invalid task ID. ID must be a positive integer."
    });
  }

  next();
}