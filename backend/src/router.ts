import categories from './controllers/categories/categories.js'
import products from './controllers/products/products.js'
import testimonials from './controllers/testimonials/testimonials.js'
import auth from './controllers/auth/auth.js'
import { createApp } from './lib/hono.js'

const router = createApp()

router.route('/categories', categories)
router.route('/products', products)
router.route('/testimonials', testimonials)
router.route('/auth', auth)

export default router
