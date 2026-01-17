import './styles.css'
import homeIcon from '../../assets/home.svg'
import { Link, useLocation } from 'react-router-dom'

export default function Header(){
    
    const location = useLocation();

    return(
        <header>
            <nav>
                <div className='drr-container'>
                    <Link to="/">
                        <p style={{ fontWeight: location.pathname === '/' ? 700 : 400}}>Início</p>
                    </Link>
                    <Link to="/products">
                        <p style={{fontWeight: location.pathname === '/products' || location.pathname === '/products/computers'
                            || location.pathname === '/products/eletronics' || location.pathname === '/products/books'
                             ? 700 : 400}}>Produtos</p>
                    </Link>
                    <Link to="/about">
                        <p style={{fontWeight: location.pathname === '/about' ? 700 : 400}}>Sobre nós</p>
                    </Link> 
                </div>
                <div className='drr-nav-image'>
                    <Link to="/">
                        <img src={homeIcon} alt="Início" />
                    </Link>
                    
                </div>
            </nav>

        </header>
    );
}