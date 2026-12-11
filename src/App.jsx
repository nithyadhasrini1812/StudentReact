import './App.css'
import Student from './component/Student'
import ProCom from './component/ProCom'
import Conditionalcom from './component/Conditionalcom'
import Twowaybind from './component/Twowaybind' 
import LocalStorage  from './component/LocalStorage'
import {BrowserRouter,Link,Routes,Route} from 'react-router-dom'
function App(){
  return (
    <>
    <h1>Hello world</h1>
    <div>
      <BrowserRouter>
      <nav>
        <Link to={'/student'}>Student||</Link>
         <Link to={'/pro'}>ProCom||</Link>
          <Link to={'/conditionalcom'}>Conditionalcom||</Link>
           <Link to={'/twowaybind'}>Twowaybind||</Link>
            <Link to={'/localstorage'}>LocalStorage||</Link>
      </nav>
<Routes>
  <Route path='/student' element={<Student/>} />
  <Route path='/pro' element={<ProCom name={"sdfsdf"} desc={"abcab"}/>}/>
  <Route path='/conditionalcom'  element={<Conditionalcom isLoggedIn={true}/>}/>
  <Route path='/twowaybind' element={<Twowaybind/>}/>
  <Route path='/localstorage'  element={<LocalStorage/>}/>
</Routes>
        </BrowserRouter>
    </div>
    </>
  )
}
 

export default App;
