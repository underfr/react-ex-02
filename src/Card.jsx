function Card({imgSrc, nickname, email, description, className, style, onMouseOver, onMouseLeave}){
    return(
        <>
        <article className={className + " card"} style={style} onMouseOver={onMouseOver} onMouseLeave={onMouseLeave}>
            <img src={imgSrc} alt="Jeannot le rigolo" onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}/>
            <h2 onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>{nickname}</h2>
            <h3 onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>{email}</h3>
            <p onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>{description}</p>
        </article>
        </>
    )
}

export default Card