import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import '../style/home.css'

const Home = () => {
    const [data, setdata] = useState([])
    const [search, setSearch] = useState("")
    const navigate = useNavigate()


    const featchdata = async () => {
        const res = await fetch("http://localhost:5000/taskflow")
        const result = await res.json()
        console.log(result)
        setdata(result)

    }

    const filterdata = data.filter((item) =>
        item.task.toLowerCase().includes(search.toLowerCase())
    )



    const handledelete = async (id) => {
        const res = await fetch(`http://localhost:5000/taskflow/${id}`, {
            method: "DELETE"
        })
        if (res.ok) {
            featchdata()
        } else {
            console.log("Delete failed")
        }
    }

    useEffect(() => {
        featchdata()
    }, [])



    return (
        <>
            <div className="home-main-container">
                <input
                    type="text"
                    placeholder="Search task..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <div className="link">
                    <Link to={"/task"} className="add-link" >Add the TaskFlow Status</Link>
                </div>
                <h1 className="hending">TaskFlow Status</h1>

                <table className="home-table" >
                    <thead className="home-th">
                        <tr className="home-tr">
                            <th>SNo</th>
                            <th>Name</th>
                            <th>TaskName</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody className="home-tbody">
                        {
                            filterdata && filterdata.map((item, index) => {
                                return (
                                    <tr className="home-tr" key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.task}</td>
                                        <td>{item.description}</td>
                                        <td>{item.status}</td>
                                        <td>
                                            <button className="btn edit-btn" onClick={() => navigate(`/update/${item._id}`)}>Edit</button>
                                            <button className="btn delete-btn" onClick={() => handledelete(item._id)}>Delete</button>
                                        </td>

                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}
export default Home