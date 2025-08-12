module.exports = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  }
  req.flash('error', 'Silakan login terlebih dahulu');
  res.redirect('/admin/login');
};
