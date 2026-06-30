import "./title.scss"

export default function Title({title, subtitle}) {
    return(
        <div className="title">
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </div>
    )
}