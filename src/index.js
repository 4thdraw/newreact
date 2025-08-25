
import ReactDOM from 'react-dom/client'; // mode_modueles 소속
import Hd from './layout/Hd' // src는 모두 상대경로
import Ft from './layout/Ft' // src는 모두 상대경로
import Index from './layout/Index';

import Thebig from './component/Thumb'

import 'bootstrap/dist/css/bootstrap.min.css'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <>
      <Hd></Hd>
      <Index></Index>
      <div className='container d-flex'>
          <Thebig cls="d-flex flex-column"></Thebig>
          <Thebig cls="d-flex flex-column-reverse"></Thebig>
          <Thebig cls="d-flex flex-column"></Thebig>
      </div>
      <Ft></Ft>
    </>
);

