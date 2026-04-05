import { BrowserRouter, Route, Routes } from "react-router-dom"
import Task from "./compont/task"
import Home from "./compont/Home"
import Update from "./compont/update"




function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/task" element={<Task />} />
          <Route path="/update/:id" element={<Update />} />

        </Routes>


      </BrowserRouter>
    </>

  )
}
export default App