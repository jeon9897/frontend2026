import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigate, useParams} from 'react-router';

function GoodsUpdate() {
  
  // 0. 프론트 버튼 클릭해서 url주소로 받아온 파라미터값
  const {g_code} =useParams(); 
  
  // 1. 상태변수 선언
  const [form, setForm] = useState({
    g_code:'',
    g_name:'',
    g_cost:''
  });

  //navigate객체 생성
  const navigate = useNavigate();

  // 2. 사용자가 선택한 데이터를 backend에서 조회하여 가져옴
  useEffect(()=>{
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/goods/${g_code}`)
    //axios.get(`http://localhost:9070/goods/${g_code}`)
    //성공이면
    .then(res=>{
      console.log('서버 응답 값 : ', res.data);
      //배열
      //sql select문으로 결과를 그대로 json으로 보내면 배열안에 객체가 담긴 형태로 옴.
      if(Array.isArray(res.data)){ //배열일 경우
        //input폼에 값을 채우기 위해 첫번째 요소인 res.data[0]을 꺼내 setForm에 넣음.
        setForm(res.data[0]);
      }else{ //단일 객체일 경우
        setForm(res.data);
      }
    })
    //실패시 오류 메세지
    .catch(err=>console.log('조회 오류 :' , err));
  },[g_code]);

  // 3. 사용자가 입력폼에 입력을 하면 저장되는 함수
  const handleChange=(e)=>{
    setForm({
      ...form, //기본 배열에 이어서 데이터 추가
      [e.target.name]:e.target.value //값 저장
    });
  }

  // 4. 사용자가 '수정하기'버튼 클릭시 해당 값을 backend에 넘기기 위한 함수
  const handleSubmit=(e)=>{
    e.preventDefault();

    //비동기로 업데이트할 내용을 백엔드서버에 전달합니다.
    axios.put(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/goods/${g_code}`,{
    //axios.put(`http://localhost:9070/goods/${g_code}`,{
      g_name:form.g_name, //상품명
      g_cost:form.g_cost //상품가격
    })
    .then(()=>{  //통신이 성공적으로 이루어지면
      alert('상품정보가 수정 완료되었습니다.');
      navigate('/goods'); //goods페이지로 이동합니다.
    })
    .catch( //통신이 실패할 경우
      err => console.log('수정 실패 : ', err)
    )
  }

  return (
    <section>
      <h2>Goods 데이터 수정 페이지</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="g_code">코드번호 : </label>
          <input type="text" name="g_code" id="g_code" value={form.g_code} readOnly />
        </p>
        <p>
          <label htmlFor="g_name">상품명 : </label>
          <input type="text" name="g_name" id="g_name" value={form.g_name} onChange={handleChange} required />
        </p>
        <p>
          <label htmlFor="g_cost">가격정보 : </label>
          <input type="number" name="g_cost" id="g_cost" value={form.g_cost} onChange={handleChange} required />
        </p>
        <div className="table_bottom">
        <button type="submit" className="btn update_btn">수정하기</button>
        </div>
      </form>
    </section>
  )
}

export default GoodsUpdate