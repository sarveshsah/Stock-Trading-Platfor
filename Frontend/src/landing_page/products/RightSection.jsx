export default function RightSection({imageURL, productName, productDescription,learnMore}) {
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6 mt-5 p-5 ">
                    <h1>{productName}</h1>
                    <p>{productDescription } </p>
                    <a href={learnMore} style={{ textDecoration:"none"}}>Learn More</a>  
                    </div>
                      <div className="col-md-6">
                    <img src={imageURL} alt="ProductName"className="p-5"/>
                </div>
            </div>
        </div>
)
} 