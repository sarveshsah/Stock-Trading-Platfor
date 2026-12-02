import { Link } from "react-router-dom";
export default function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googleplay, appstore}) {
    return (
        <div className="container">
            <div className="row ">
                <div className="col-md-6 p-5">
                    <img src={imageURL} className="p-5"/>
                </div>
                <div className="col-md-6 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDescription } </p>
                    <div>
                    <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo</a>
                    <a href={learnMore} style={{marginLeft:"50px", textDecoration:"none"}}>Learn More</a>
                    </div>
                    <div className="mt-3">
                    <a href={googleplay}>
                    <img src="public/media/images/googlePlayBadge.svg" />
                    </a>
                    <a href={appstore}>
                    <img src="public/media/images/appstoreBadge.svg" style={{marginLeft:"50px"}}/>
                    </a>
                    </div>
                </div>
            </div>
        </div>
    )
} 
