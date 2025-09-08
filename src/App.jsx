import Feed from "./Feed"
import Sidebar from "./Sidebar"
import Sidebarsm from "./Sidebarsm"
import Suggessions from "./Suggessions"
import Topelesm from "./Topelesm"


function App() {


  return (
    <>
    <div className="d-none d-lg-block d-md-block">
      <div className="d-flex vh-100">
        <div className="w-20 ">
          <Sidebar/>
        </div>
        <div className="w-50">
          <Feed/>
        </div>
        <div className="w-30">
          <Suggessions/>
        </div>
      </div>
    </div>
    <div className="d-block d-sm-none">
      <div>
        <Topelesm/>
      </div>
      <div className="d-flex flex-column">
          <Feed/>
      </div>
      <div>
        <Sidebarsm/>
      </div>
    </div>
    </>
  )
}

export default App
