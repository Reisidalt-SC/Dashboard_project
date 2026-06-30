import "./card.scss";



export default function Card({name, value, date}) {
    return(
        <div className="card">
            <div className="above_area">
                <div className="monetary_info">
                    <span>{name}</span>
                    <strong>R$ {value}</strong>
                </div>
                <div className="logo">
                    <i className="bi bi-wallet2"></i>
                </div>
            </div>
            <div className="below_area">
                <div className="porcent_info">
                    <i className="bi bi-arrow-up-right-square"></i>
                    <span>{date}</span>
                </div>
            </div>
        </div>
    )
}