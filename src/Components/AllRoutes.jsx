import { Route, Routes } from "react-router-dom"
import { Account } from "../Pages/Account"
import { Cart } from "../Pages/Cart"
import { Checkout } from "../Pages/Checkout"
import { Contact } from "../Pages/Contact"
import { Faq } from "../Pages/Faq"
import { ForgotPassword } from "../Pages/ForgotPassword"
import { Home } from "../Pages/Home"
import { Login } from "../Pages/Login"
import { NotFound } from "../Pages/NotFound"
import { OrderSuccess } from "../Pages/OrderSuccess"
import { Orders } from "../Pages/Orders"
import { ProductDetails } from "../Pages/ProductDetails"
import { Products } from "../Pages/Products"
import { Signup } from "../Pages/Signup"
import { StaticPage } from "../Pages/StaticPage"
import { Wishlist } from "../Pages/Wishlist"
import { ProtectedRoute } from "./ProtectedRoute"

export const AllRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/products/:category' element={<Products />} />
            <Route path='/product-details/:id' element={<ProductDetails />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/wishlist' element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
            <Route path='/checkout' element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path='/order-success/:orderId' element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>} />
            <Route path='/orders' element={<ProtectedRoute><Orders /></ProtectedRoute>} />
            <Route path='/account' element={<ProtectedRoute><Account /></ProtectedRoute>} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/change-password' element={<ForgotPassword />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/faq' element={<Faq />} />
            <Route path='/about' element={<StaticPage page='about' />} />
            <Route path='/shipping-returns' element={<StaticPage page='shipping' />} />
            <Route path='/privacy-policy' element={<StaticPage page='privacy' />} />
            <Route path='/terms' element={<StaticPage page='terms' />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    )
}
