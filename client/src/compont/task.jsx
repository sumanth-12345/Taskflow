import { useState } from "react"
import { useNavigate } from "react-router-dom"
import '../style/style.css'


const Task = () => {
    const [task, settask] = useState({ name: "", task: "", description: "", status: "" })
    const navigate = useNavigate()


    const handlechange = (e) => {
        const { name, value } = e.target
        settask({ ...task, [name]: value })
    }
    const handleadd = async (e) => {
        e.preventDefault()
        try {
            await fetch("http://localhost:5000/taskflow", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(task)
            })

        } catch (err) {
            console.log("err")
        }
        navigate("/", { replace: true })

    }

    return (
        <>
            <div className="main-container">
                <form className="container-form" onSubmit={handleadd}>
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
                    <button className="submit" type="submit" >submit</button>
                </form>
            </div>
        </>
    )
}
export default Task