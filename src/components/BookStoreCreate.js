import React, {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router';

function BookStoreCreate() {
  // 1. 상태변수 만들기
  const [form, setForm] = useState({
    name:'',
    area1:'',
    area2:'',
    area3:'',
    book_cnt:0,
    owner_nm:'',
    tel_num:''
  });

  //2. url주소 관리를 위한 변수
  const navigate = useNavigate();

  // 2. 사용자가 입력폼에 데이터 입력시 발생되는 함수
  const handleChange=(e)=>{
    const {name, value} = e.target; //입력값 변수
    setForm((prev)=>({
      ...prev,
      // 삼항조건연산자를 사용하여 값이 book_cnt일 경우에만 숫자형으로 변환
      [name]:name ==='book_cnt'?Number(value):value
    }));
  }

  //3. 사용자가 '신규상품등록'버튼을 클릭시 실행되는 함수
  const handleSubmit=(e)=>{
    e.preventDefault(); //새로고침 방지
    axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/bookstore', form)
    // axios.post('http://localhost:9070/bookstore', form)
    .then(()=>{ //연결 성공시 실행할 내용.
      alert('상품이 등록 완료되었습니다.');
      navigate('/bookstore'); //해당 페이지로 이동하기
    })
    .catch((err)=>{  //실패시 출력할 내용. 
      console.error(err);
      alert('상품 등록이 실패하였습니다.');
    });
  }

  return (
    <section>
      <h2>2. Books DB입력을 위한 페이지</h2>  
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">서점명 : </label>
          <input type="text"
            id="name"
            name="name"
            placeholder="서점명"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="area1">지역1(시) : </label>
          <select
            id="area1"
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
        </div>
        <div>
          <label htmlFor="area2">지역2(구) : </label>
          <select id="area2"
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
        </div>
        <div>
          <label htmlFor="area3">지역3(동)</label>
          <select id="area3" name="area3"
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
        </div>
        <div>
          <label htmlFor="book_cnt">상품개수 :</label>
          <input type="number" id="book_cnt"  name="book_cnt"
            value={form.book_cnt}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="owner_nm">대표자명 : </label>
          <input 
              id="owner_nm" name="owner_nm"
              placeholder="대표자명"
              value={form.owner_nm}
              onChange={handleChange}
              required
            />
        </div>
        <div>
          <label htmlFor="tel_num">전화번호 : </label>
          <input
            type="tel"
            id="tel_num" name="tel_num"
            value={form.tel_num}
            onChange={handleChange}
            placeholder="02-1234-5678"
            requried
          />
        </div>
        <div className="form_btn">
          <button type="submit" className="btn write_btn">신규 상품 등록</button>
        </div>
      </form>
    </section>
  )
}

export default BookStoreCreate