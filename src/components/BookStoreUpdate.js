import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigate, useParams} from 'react-router';

function BookStoreUpdate() {
  //1. url경로에서 code에 해당하는 데이터를 가져오기
  //사용자가 수정할 데이터가 몇번째인지를 알기 위해 code값 가져옴.
  const{code} = useParams();

  //2. 상태변수 선언
  const[form, setForm] = useState({
    code:'',
    name:'',
    area1:'',
    area2:'',
    area3:'',
    book_cnt:'',
    owner_nm:'',
    tel_num:''
  });

  const navigate = useNavigate();

  //3. 비동기방식으로 해당 코드에 맞는 데이터를 조회하여 가져와서 변수에 각각 대입 출력하기
  useEffect(()=>{
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/bookstore/${code}`)
    //axios.get(`http://localhost:9070/bookstore/${code}`)
    //연결 성공시
    .then(res=>{
        console.log('서버 응답 값: ', res.data);
        setForm(res.data);
      }      
    )
    //연결 실패시
    .catch(err=> console.log('조회 오류 : ', err));
  },[code])

  // 3. 폼태그에 입력시 발생되는 함수(값을 백엔드측에 전달하기 위해)
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value //사용자가 입력한 값을 각각 변수에 저장
    })
  }

  //4. 수정하기 버튼 클릭시 실행되는 함수
  const handleSubmit=(e)=>{
    //1. 새로고침 방지
    e.preventDefault();

    //2. 비동기 방식으로 업데이트할 내용을 백엔드에 전송
    axios.put(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/bookstore/update/${code}`, {
    // axios.put(`http://localhost:9070/bookstore/update/${code}`, {
      name:form.name,//1. 서점명
      area1:form.area1, //2. 지역1
      area2:form.area2, //3. 지역2
      area3:form.area3, //4. 지역3
      book_cnt:form.book_cnt, //5, 수량
      owner_nm:form.owner_nm, //6. 대표자 이름
      tel_num:form.tel_num //7.연락처
    })
    .then(()=>{ //통신이 성공적으로 이루어질 경우
      alert('상품정보가 수정 완료되었습니다.');
      navigate('/bookstore');//bookstore페이지로 이동
    })
    .catch( //통신이 실패할 경우
      err=>console.log('수정 실패 : ', err)
    );
  }

  return (
    <section>
      <h2>2. BookStore 데이터 수정(업데이트)을 위한 문서입니다.</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="code">Code : </label>
          <input 
            id="code" 
            name="code" 
            value={form.code}
            readOnly 
          />
        </p>
        <p>
          <label htmlFor="name">서점명 : </label>
          <input 
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </p>
        <p>
          <label htmlFor="area1">지역1(시) : </label>
          <select id="area1"
            name="area1"
            value={form.area1}
            onChange={handleChange}
            required
          >
            <option value="">지역을 선택하세요.</option>
            <option value="서울">서울</option>
            <option value="경기">경기</option>
            <option value="경남">경남</option>
            <option value="광주">광주</option>
            <option value="강원">강원</option>
            <option value="대전">대전</option>
            <option value="대구">대구</option>
            <option value="부산">부산</option>
            <option value="제주도">제주도</option>
          </select>
        </p>
        <p>
          <label htmlFor="area2">지역2(구) : </label>
          <select
            id="area2"
            name="area2"
            value={form.area2}
            onChange={handleChange}
            required
          >
            <option value="">지역2를 선택하세요.</option>
            <option value="서초">서초</option>
            <option value="성남">성남</option>
            <option value="남구">남구</option>
            <option value="창원">창원</option>
            <option value="서귀포">서귀포</option>
            <option value="수영">수영</option>
            <option value="경기">경기</option>
          </select>
        </p>
        <p>
          <label htmlFor="area3">지역3(동) : </label>
          <select
            id="area3" name="area3"
            value={form.area3}
            onChange={handleChange}
            required
          >
              <option value="">지역3를 선택하세요</option>
              <option value="방배">방배</option>
              <option value="청담">청담</option>
              <option value="구기">구기</option>
              <option value="인사">인사</option>
              <option value="명동">명동</option>
              <option value="익선">익선</option>
              <option value="삼청">삼청</option>
          </select>
        </p>
        <p>
          <label htmlFor="number">상품개수 : </label>
          <input 
            id="book_cnt"
            type="number"
            name="book_cnt"
            value={form.book_cnt}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="owner_nm">대표자명 : </label> 
          <input 
            id="owner_nm" name="owner_nm"
            value={form.owner_nm}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="tel_num">전화번호 : </label>
          <input 
            id="tel_num" name="tel_num"
            value={form.tel_num}
            onChange={handleChange}
            required
          />
        </p>
        <div className="table_bottom">
          <button type="submit" className="btn insert_btn">수정하기</button>
        </div>
      </form>
    </section>
  )
}

export default BookStoreUpdate