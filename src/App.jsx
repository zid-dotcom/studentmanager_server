import Landing from './Landing'
import {Route,Routes} from 'react-router-dom' 
import Header from './Header'
import Addstudent from './Addstudent'
import Editstudent from './Editstudent'


const App = () => {
  return (
   <>
   <Header/>

   <Routes>

    <Route path='/' element={<Landing/>}/>
    <Route path='/add' element={<Addstudent/>}/>
    <Route path='/update/:id' element={<Editstudent/>}/>
   </Routes>

 
   </>
  )
}

export default App
