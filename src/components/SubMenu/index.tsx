import { Link, useLocation } from 'react-router-dom';
import './styles.css'

export default function SubMenu() {

    const location = useLocation();

    return (
        <div className='drr-submenu-container'>
            <Link to="/products/computers">
                <p style={{ fontWeight: location.pathname === '/products/computers' || 
                    location.pathname === '/products' ? 700 : 400 }}>Computadores</p>
            </Link>
            <Link to="/products/eletronics">
                <p style={{ fontWeight: location.pathname === '/products/eletronics' ? 700 : 400 }}>Eletrônicos</p>
            </Link>
            <Link to="/products/books">
                <p style={{ fontWeight: location.pathname === '/products/books' ? 700 : 400 }}>Livros</p>
            </Link>
        </div>
    );
}