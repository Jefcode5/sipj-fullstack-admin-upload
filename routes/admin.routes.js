const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const adminController = require('../controllers/admin.controller');

const destinasi = require('../controllers/destinasi.controller');
const akomodasi = require('../controllers/akomodasi.controller');
const transportasi = require('../controllers/transportasi.controller');
const kuliner = require('../controllers/kuliner.controller');
const multer = require('multer');
const path = require('path');

// multer setup - store in public/uploads with original extension
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'public', 'uploads'));
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = Date.now() + '-' + Math.round(Math.random()*1E9) + ext;
    cb(null, name);
  }
});
const upload = multer({ storage: storage });

// dashboard
router.get('/', auth, adminController.dashboard);

// destinasi
router.get('/destinasi', auth, destinasi.list);
router.get('/destinasi/create', auth, destinasi.showCreate);
router.post('/destinasi', auth, upload.single('image'), destinasi.create);
router.get('/destinasi/:id/edit', auth, destinasi.showEdit);
router.post('/destinasi/:id', auth, upload.single('image'), destinasi.update);
router.post('/destinasi/:id/delete', auth, destinasi.remove);

// akomodasi
router.get('/akomodasi', auth, akomodasi.list);
router.get('/akomodasi/create', auth, akomodasi.showCreate);
router.post('/akomodasi', auth, upload.single('image'), akomodasi.create);
router.get('/akomodasi/:id/edit', auth, akomodasi.showEdit);
router.post('/akomodasi/:id', auth, upload.single('image'), akomodasi.update);
router.post('/akomodasi/:id/delete', auth, akomodasi.remove);

// transportasi
router.get('/transportasi', auth, transportasi.list);
router.get('/transportasi/create', auth, transportasi.showCreate);
router.post('/transportasi', auth, upload.single('image'), transportasi.create);
router.get('/transportasi/:id/edit', auth, transportasi.showEdit);
router.post('/transportasi/:id', auth, upload.single('image'), transportasi.update);
router.post('/transportasi/:id/delete', auth, transportasi.remove);

// kuliner
router.get('/kuliner', auth, kuliner.list);
router.get('/kuliner/create', auth, kuliner.showCreate);
router.post('/kuliner', auth, upload.single('image'), kuliner.create);
router.get('/kuliner/:id/edit', auth, kuliner.showEdit);
router.post('/kuliner/:id', auth, upload.single('image'), kuliner.update);
router.post('/kuliner/:id/delete', auth, kuliner.remove);

module.exports = router;
