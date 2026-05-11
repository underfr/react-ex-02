function Card({imgSrc, nickname, email, description, className, style}){
    return(
        <>
        <article className={className + " card"} style={style}>
            <img src={imgSrc} alt="Jeannot le rigolo" />
            <h2>{nickname}</h2>
            <h3>{email}</h3>
            <p>{description}</p>
        </article>
        </>
    )
}

export default Card