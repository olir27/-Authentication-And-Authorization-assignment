import { useParams } from "react-router-dom"

export default function details(){
   const {name,email} = useParams()
    if(!name || email){
        return <h2>User is not found</h2>
    }
    return(
    <>
     <div>
     <div>
       <h1>Welcome back,username!</h1>
       <p>manage your account details and information</p>
        </div>
        <div>
            <h2>Sign out</h2>
        </div>
        </div>

       {/*  */}
       <section className="main">
       <div className="page1">
        <h2>profile information</h2>
        <p>your account details and infomation </p>
       </div>
       <div className="page2">
        <p>Full name</p>
        <p>User name</p>
       </div>
       <div className="page3">
        <p>Email adderss</p>
        <p>Username@gamil.com</p>
       </div>
       <div className="page4">
        <p>account status</p>
        <p>Active</p>
       </div>
       </section>
    </>
   )

}