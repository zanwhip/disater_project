import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';

const routes = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/product/:id',
    element: <ProductDetail />,
  },
];

export default routes;