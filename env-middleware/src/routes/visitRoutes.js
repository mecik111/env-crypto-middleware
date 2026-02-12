const router = require('express').Router();
const controller = require('../controllers/visitController');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');

router.get('/new', requireLogin, controller.newForm);
router.post('/', requireLogin, controller.create);
router.get('/list', requireLogin, requireRole('doctor'), controller.list);
router.post('/:id/delete', requireLogin, requireRole('doctor'), controller.remove);

module.exports = router;