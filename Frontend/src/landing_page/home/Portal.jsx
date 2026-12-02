import '../Css/portal.css'
export default function Portal() {
    return (
        <div className=" mt-5">
             <div className="col-lg-6">
                 <h2>Support Portal</h2>
             </div >
             <div className='col-lg-6'>
               <button className='portal-button btn sm-4'>My tickets</button>
             </div>
            {/* <div class="input-group mb-3">
            <input type="text"  class="form-control" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
            </div> */}
        </div>
    )
}