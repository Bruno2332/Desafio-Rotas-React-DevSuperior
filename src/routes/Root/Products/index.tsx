import './styles.css'
import SubMenu from "../../../components/SubMenu";
import { Outlet } from 'react-router-dom';


export default function Products() {

    return(
        <section id="drr-products-section">
            <SubMenu />
            <Outlet />
        </section>
    );
}