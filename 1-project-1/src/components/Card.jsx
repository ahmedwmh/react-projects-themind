

export default function Card ({title,img_url,description,label}){

    return (
        <div className="card">
            <img  width={200} src={img_url} alt="" />
            <h1>{title}</h1>
            <p>{description}</p>
            <span>{label}</span>
        </div>
    )
}