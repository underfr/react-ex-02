import Like from "./Like.jsx"

function Card({imgSrc, nickname, email, description, className, style, onMouseOver, onMouseLeave}){
    return(
        <>
        <article className={className + " card"} style={style} onMouseOver={onMouseOver} onMouseLeave={onMouseLeave}>
            <img src={imgSrc} alt="Jeannot le rigolo"/>
            <h2>{nickname}</h2>
            <h3>{email}</h3>
            <p>{description}</p>
            <Like />
        </article>
        </>
    )
}

export default Card