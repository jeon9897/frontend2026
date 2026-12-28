import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router';
import axios from 'axios';

function Join2() {
  // 1. 상태변수 선언
  const [form, setForm] = useState({
    username:'', //1. 아이디 변수
    password:'', //2. 패스워드 변수
    password2:'', //3. 패스워드 확인 변수
    email :'', //4. 이메일 변수
    tel:'', //5. 전화번호 변수
  });

  const [error, setError] = useState(''); //회원가입 실패시 나오는 에러변수
  const [success, setSuccess] = useState('');//회원가입 성공시 출력되는 변수

  //사용자가 입력양식에 입력을 할때 내용을 변수에 담기 위함
  const handleChange=(e)=>{
    //사용자가 각가 입력폼에 데이를 입력하면 그 해당 속성값을 변수에 담는다.
    setForm({
      ...form,//기존 폼 변수에 이어서 값을 담는다.
      [e.target.name]:e.target.value
    });

    // 데이터가 없으면 '에러', '성공'으로 출력되게 합니다.
    setError(''); //초기화
    setSuccess(''); //초기화
  }

  //사용자가 입력양식에 입력을 모두 완료하고 '가입완료'를 눌렀을 경우
  const handleSubmit= async e =>{

    e.preventDefault(); //새로고침 방지

    //비밀번호1, 비밀번호2가 같은지를 비교하는 유효성검사를 합니다.
    if(form.password !== form.password2){
      setError('비밀번호가 일치하지 않습니다. 다시 확인하세요.')
      return;
    }

    //backend서버측에 POST방식으로 데이터값을 전달합니다.
    try{ //성공시 내용
      await axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/register2',{
      //await axios.post('http://localhost:9070/register2',{
        username:form.username,
        password:form.password,
        tel:form.tel,
        email:form.email
      });

      setSuccess('회원가입이 완료되었습니다.')
      setForm({
        username:'',
        password:'',
        password2:'',
        tel:'',
        email:'',
      });

      // 회원가입 성공시 해당페이지(로그인)로 이동하기
      //navigate('/login2');

    }catch(error){ //실패시 내용
      setError('회원가입 실패 : 아이디가 이미 존재하거나 서버 오류입니다.')
    }
  };

  // 가입취소시 모든 변수값 초기화
  const onSubReset=(e)=>{
    e.preventDefault();
    setForm({
      username:'', //1. 아이디 변수 초기화
      password:'', //2. 패스워드 변수 초기화
      password2:'', //3. 패스워드 확인 변수 초기화
      email :'', //4. 이메일 변수 초기화
      tel:'', //5. 전화번호 변수 초기화
    })
  }

  return (
    <section className="login-container">
      <h2 className="title2">회원가입2</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username">아이디 : </label>
          <input type="text" 
            name="username"
            id="username"
            onChange={handleChange}
            value={form.username}
            placeholder='아이디를 입력하세요.'
          />
        </p>

        <p>
          <label htmlFor="password">패스워드 : </label>
          <input type="password" 
            name="password"
            id="password"
            onChange={handleChange}
            value={form.password}
            placeholder="패스워드를 입력하세요."
          />
        </p>

        <p>
          <label htmlFor="password2">패스워드 확인 : </label>
          <input type="password" 
            name="password2"
            id="password2"
            onChange={handleChange}
            value={form.password2}
            placeholder="패스워드 확인"
          />
        </p>

        <p>
          <label htmlFor="tel">연락처 : </label>
          <input type="tel" 
            name="tel"
            id="tel"
            onChange={handleChange}
            value={form.tel}
            placeholder='000-0000-0000'
          />
        </p>

        <p>
          <label htmlFor="email">이메일 주소 : </label>
          <input type="email" 
            name="email"
            id="email"
            onChange={handleChange}
            value={form.email}
            placeholder='id@naver.com'
          />
        </p>
        <p>
          <input type="submit" className="btn login_btn2" value="회원가입" />
          <input type="reset" className="btn join_btn" onClick={onSubReset} value="가입취소" />
        </p>

        {/* 회원가입 실패일 경우 나오는 문구 */}
        {error&&<p style={{color:'#f00'}}>{error}</p>}

        {/* 회원가입 성공을 경우 나오는 문구 */}
        {success&&<p style={{color:'green'}}>{success}</p>}
      </form>
    </section>
  )
}

export default Join2