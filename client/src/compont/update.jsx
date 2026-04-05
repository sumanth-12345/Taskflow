import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import '../style/style.css'

const Update = () => {
    const [taskdata, settaskdata] = useState({ name: "", task: "", description: "", status: "" })
    const navigate = useNavigate()
    const { id } = useParams()

    const handlechange = (e) => {
        const { name, value } = e.target
        settaskdata({ ...taskdata, [name]: value })
    }

    const featchdata = async () => {
        const res = await fetch(`http://localhost:5000/taskflow`)
        const data = await res.json()
        const user = data.find((item) => item._id === id)
        settaskdata(user)

    }

    useEffect(() => {
        if (id) {
            featchdata()
        }
    }, [id])




    const handleaupdate = async (e) => {
        e.preventDefault()

        await fetch(`http://localhost:5000/taskflow/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(taskdata)
        })


        navigate("/", { replace: true })

    }

    return (
        <>

            <div className="main-container">
                <form className="container-form" onSubmit={handleaupdate}>
                    <div className="content-sub">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" required onChange={handlechange} />
                    </div>
                    <div className="content-sub">
                        <label htmlFor="task">TaskName</label>
                        <input type="text" id="task" name="task" required onChange={handlechange} />
                    </div>
                    <div className="content-sub">
                        <label htmlFor="description">Description</label>
                        {/* <input type="text" id="description" name="description" required onChange={handlechange} style={{ height: "60px", width: "300px" }} /> */}
                        <textarea className="desc" name="description" id="descripton" required onChange={handlechange} />
                    </div>
                    <div className="content-sub">
                        <label htmlFor="status">Status</label>
                        <select name="status" id="status" required onChange={handlechange}>
                            <option value="">select</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Pending">Pending</option>
                            <option value="Fulfilled">Fulfilled</option>
                        </select>
                    </div>
                    <button className="submit" type="submit" >Update</button>
                </form>
            </div>
        </>
    )
}
export default Update