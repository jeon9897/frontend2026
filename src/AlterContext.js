import { createContext, useState, useEffect } from "react";
import axios from 'axios';

//1. 컨텍스트 생성 - 공유할 데이터 공간(컨텍스트)을 생성합니다.
export const AlterContext = createContext();

//2. 전역변수를 전달하기 위한 함수(부모)
export function AlterProvider({children}) {
  //상태변수 선언
  const [goodsCount, setGoodsCount] = useState(0);
  const [booksCount, setBooksCount] = useState(0);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [login2Count, setLogin2Count] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);

  //비동기 방식으로 백엔드에 접근하여 각 데이터 개수를 가져옵니다.
  useEffect(()=>{
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/goods`) //주소로 요청
    // axios.get(`http://localhost:9070/goods`) //주소로 요청
    .then( //성공시 자료개수만 가져옴
      res=>setGoodsCount(res.data.length))
    .catch((err) => {
      if (axios.isCancel(err)) return;
      console.error("상품 개수 조회 실패:", err);
      setGoodsCount(0);
    });

    //bookstore자료 조회하기
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/bookstore`) //주소로 요청
    //axios.get(`http://localhost:9070/bookstore`) //주소로 요청
    .then( //성공시 자료개수만 가져옴
      res=>setBooksCount(res.data.length))
    .catch((err) => {
      if (axios.isCancel(err)) return;
      console.error("상품 개수 조회 실패:", err);
      setBooksCount(0);
    });

    // fruits자료 조회하기
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/fruits`) //주소로 요청
    //axios.get(`http://localhost:9070/fruits`) //주소로 요청
    .then( //성공시 자료개수만 가져옴
      res=>setFruitsCount(res.data.length))
    .catch((err) => {
      if (axios.isCancel(err)) return;
      console.error("상품 개수 조회 실패:", err);
      setFruitsCount(0);
    });

    // login2(users2) 가입자수 조회하기
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/api/users2/count`) //주소로 요청
    //axios.get(`http://localhost:9070/api/users2/count`) //주소로 요청
    .then( //성공시 가입자수(count)만 가져옴
      res=>setLogin2Count(res.data.count))
    .catch((err) => {
      if (axios.isCancel(err)) return;
      console.error("가입자수 조회 실패:", err);
      setLogin2Count(0);
    });

    // question자료 조회하기
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/api/question`) //주소로 요청
    //axios.get(`http://localhost:9070/api/question`) //주소로 요청
    .then( //성공시 자료개수만 가져옴
      res=>setQuestionCount(res.data.length))
    .catch((err) => {
      if (axios.isCancel(err)) return;
      console.error("문의개수 조회 실패:", err);
      setQuestionCount(0);
    });

  },[]); //데이터베이스 가져오기는 한번만 실행함.

  return (
    <AlterContext.Provider value={{
      //전달할 변수와 함수명
      goodsCount, setGoodsCount,
      booksCount, setBooksCount,
      fruitsCount, setFruitsCount,
      login2Count, setLogin2Count,
      questionCount, setQuestionCount
    }}>
      {children}
    </AlterContext.Provider>
  )
}