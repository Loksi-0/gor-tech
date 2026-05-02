import { createApp } from './lib/hono.js'
import categories from './controllers/categories.js'
import products from './controllers/products.js'
import testimonials from './controllers/testimonials.js'
import auth from './controllers/auth.js'
import tariffs from './controllers/tariffs.js'
import orders from './controllers/orders.js'
import users from './controllers/users.js'
import mails from './controllers/mails.js'
import calls from './controllers/calls.js'
import cms from './controllers/cms.js'
import districts from './controllers/districts.js'

const router = createApp()

router.route('/categories', categories)
router.route('/products', products)
router.route('/testimonials', testimonials)
router.route('/auth', auth)
router.route('/users', users)
router.route('/tariffs', tariffs)
router.route('/orders', orders)
router.route('/mails', mails)
router.route('/calls', calls)
router.route('/cms', cms)
router.route('/districts', districts)

export default router
