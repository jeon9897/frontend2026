import React from 'react';
import './App.css';
import {BrowserRouter, Routes, Route, Link} from 'react-router';
import Main from './components/Main';
import Goods from './components/Goods';
import GoodsCreate from './components/GoodsCreate';
import GoodsUpdate from './components/GoodsUpdate';
import BookStore from './components/BookStore';
import BookStoreCreate from './components/BookStoreCreate';
import BookStoreUpdate from './components/BookStoreUpdate';
import Fruits from './components/Fruits';
import FruitsCreate from './components/FruitsCreate';
import FruitsUpdate from './components/FruitsUpdate';
import Noodle from './components/Noodle';
import Login from './components/Login';
import Join from './components/Join';
import Login2 from './components/Login2';
import Join2 from './components/Join2';
import Question from './components/Question';
import { AlterProvider, AlterContext } from './AlterContext';

// 자식콤포넌트
function AppContent() {

  //1. 숫자 알림 카운트 변수
  const {goodsCount} = React.useContext(AlterContext);
  const {booksCount} = React.useContext(AlterContext);
  const {fruitsCount} = React.useContext(AlterContext);
  const {login2Count} = React.useContext(AlterContext);
  const {questionCount} = React.useContext(AlterContext);

  //2. 뱃지 스타일
  const badgeStyle={
    display: 'inline-block',
    marginLeft: 6,
    background: '#ff0000',
    color: '#ffffff',
    borderRadius: '50%',
    width: '22px',
    height: '22px',
    fontSize: '14px',
    textAlign: 'center',
    lineHeight: '22px',
    fontWeight: 'bold'
  }

  return (
    <>
      <BrowserRouter>
        <header>
          <h1>Frontend(React) + Backend(MySQL) Setting, DB데이터 입력(C)/수정(U)/출력(R)/삭제(D)</h1>
          <nav>
            <ul>
              <li><Link to='/'>Main</Link></li>
              <li><Link to='/goods'>Goods
                {goodsCount>0&&(
                  <span style={badgeStyle}>
                    {goodsCount}
                  </span>
                )}
              </Link></li>              
              <li><Link to='/bookstore'>BookStore
              {booksCount>0&&(
                <span style={badgeStyle}>
                  {booksCount}
                </span>
              )}
              </Link></li>
              <li><Link to='/fruits'>Fruits
                {fruitsCount>0&&(
                  <span style={badgeStyle}>
                    {fruitsCount}
                  </span>
                )}
              </Link></li>
              <li><Link to='/noodle'>Noodle</Link></li>
              <li><Link to='/login'>로그인&회원가입</Link></li>
              <li><Link to='/login2'>로그인&회원가입2
                {login2Count>0&&(
                  <span style={badgeStyle}>
                    {login2Count}
                  </span>
                )}
              </Link></li>
              <li><Link to='/question'>문의하기
              {questionCount>0&&(
                <span style={badgeStyle}>
                  {questionCount}
                </span>
              )}
              </Link></li>
            </ul>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path='/' element={<Main />} ></Route>
            <Route path='/goods' element={<Goods />} ></Route>
            <Route path='/goodscreate' element={<GoodsCreate />} ></Route>
            <Route path='/goods/:g_code' element={<GoodsUpdate />} ></Route>
            <Route path='/bookstore' element={<BookStore />} ></Route>
            <Route path='/bookstorecreate' element={<BookStoreCreate />} ></Route>
            <Route path='/bookstore/:code' element={<BookStoreUpdate />} ></Route>
            <Route path='/fruits' element={<Fruits />} ></Route>
            <Route path='/fruitscreate' element={<FruitsCreate />} ></Route>
            <Route path='/fruits/:num' element={<FruitsUpdate />} ></Route>
            <Route path='/noodle' element={<Noodle />} ></Route>
            <Route path='/login' element={<Login />} ></Route>
            <Route path='/register' element={<Join />} ></Route>
            <Route path='/login2' element={<Login2 />} ></Route>
            <Route path='/register2' element={<Join2 />} ></Route>
            <Route path='/question' element={<Question />} ></Route>
          </Routes>
        </main>

        <footer>
          <address>Copyright&copy;2026 React Frontend_Backend + MySQL all rights reserved.</address>
        </footer>
      </BrowserRouter>
    </>
  );
}

// 부모콤포넌트
function App(){
  return(
    <AlterProvider>
      <AppContent />
    </AlterProvider>
  );
}

export default App;
