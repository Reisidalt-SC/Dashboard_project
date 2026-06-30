import "./detailedcard.scss";


export default function DetailedCard({name, tag, date, type, value, onDelete}) {





    return(
        <div className="detailed_card">
            <div className="above_area">
                <div className="logo">
                    <i className="bi bi-cash-coin"></i>
                </div>
                <div className="transaction_info">
                    <span>{name}</span>
                    <div className="detailed_info">
                        <span>{tag}</span>
                        <span>{date}</span>
                        <span>{type}</span>
                    </div>
                </div>
            </div>
            <div className="below_area">
                <span>R$ {value}</span>
                <button onClick={onDelete}><i className="bi bi-x-octagon"></i></button>
            </div>
        </div>
    )
}