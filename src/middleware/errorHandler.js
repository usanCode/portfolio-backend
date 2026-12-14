
function errorHandler(err, req, res, next) {
  console.error(err);

  // Handle duplicate email errors
  if (err.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "An account with this email already exists"
    });
  }

  // Handle images larger than 5 MB
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "Image must not exceed 5 MB"
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error"
  });
}

module.exports = errorHandler;
