import "./header.scss";
import { Link } from "react-router-dom";


export default function Header() {
    return(
        <header className="header">
            <nav className="header_nav">
                <ul className="nav_buttons">
                    <li><label htmlFor="">Home</label><Link to="/"><i className="bi bi-list"></i></Link></li>
                    <li><label htmlFor="">Transações</label><Link to="/transactions"><i className="bi bi-arrow-left-right"></i></Link></li>
                    <li><label htmlFor="">Calendário</label><Link to="/calendar"><i className="bi bi-stars"></i></Link></li>
                    <li><label htmlFor="">Metas</label><Link to="/goals"><i className="bi bi-stars"></i></Link></li>
                    <li><label htmlFor="">Adicionar</label><Link to="/new-transaction"><i className="bi bi-plus-square"></i></Link></li>
                </ul>
            </nav>
        </header>
    )
}