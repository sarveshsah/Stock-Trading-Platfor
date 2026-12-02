import '../Css/portal.css'
export default function SupportPortal() {
    return (
        <div className="container mt-5 p-5">
            <div className='row'>
             <div className="col-lg-10">
                 <h1 >Support Portal</h1>
             </div >
             <div className='col-lg-2'>
               <button className='portal-button btn sm-4'>My tickets</button>
             </div>
             </div>
            <div className="input-group mt-4 " style={{height:'3.5rem'}} >
            <input type="text"  class="form-control" placeholder="Eg:How do I open my account, How do i activate F&O..." aria-label="Username" aria-describedby="basic-addon1" />
            </div>
        </div>
    )
}