export function timer(req, res, next) {
  req.requestTime = new Date().toISOString();
  next();
}
