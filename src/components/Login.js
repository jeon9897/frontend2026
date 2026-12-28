import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router';
import axios from 'axios';

function Login() {
  //1. 상태변수 선언
  const [form, setForm] = useState({
    username:'', //아이디 저장을 위한 변수
    password:''  //패스워드 저장을 위한 변수
  });

  //페이지 이동을 위한 변수
  const navigate = useNavigate();

  const [error, setError] = useState(''); //에러 출력을 위한 변수

  //2. 폼 내용 입력시 발생되는 함수
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  //3. 로그인하기 버튼 클릭시 실행되는 함수
  const handleSubmit= async e =>{
    e.preventDefault(); //새로고침 방지
    setError('');

    try{ //성공시 실행할 내용
      const res = await axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/login', form);
      //const res = await axios.post('http://localhost:9070/login', form);

      //사용자 인증이 끝나면 '토큰'을 발급합니다.
      localStorage.setItem('token', res.data.token);
      //사용자 아이디 저장
      localStorage.setItem('username', form.username);

      alert('로그인 성공');
      navigate('/'); //메인으로 이동하기

    }catch(err){ //실패시 실행할 내용
      setError('로그인 실패 : 아이디와 패스워드를 다시 확인하세요.');
    }
  };

  return (
    <section>
      <h2 className="title2">로그인 폼(form)구현</h2>

      <form onSubmit={handleSubmit}  className="login-container">
        <p>
          <label htmlFor="username">아이디 : </label>
          <input type="text"
            className="input-box"
            id="username"
            name="username"
            placeholder='아이디'
            value={form.username}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="password">패스워드 : </label>
          <input type="password" 
            className="input-box"
            id="password"
            name="password"
            placeholder='패스워드'
            value={form.password}
            onChange={handleChange}
            required
          />
        </p>
        <p className="btn-group">
          <input type="submit" 
            value="로그인"
            className="btn login_btn"
          />
        </p>

        {error&&<p style={{color:'red'}}>{error}</p>}

        <p className="btn-group">
          <Link to='/id_search'>아이디 찾기</Link>&#10072;
          <Link to='/pw_search'>패스워드 찾기</Link>&#10072;
          <Link to='/register'>회원가입</Link>
        </p>

        {/* 카카오 로그인 api서비스 */}

      </form>
      <article className="description">
        <dl>
          <dt>* 로그인 구현 전체 구성</dt>
          <dd>1. 프론트엔드(React) : 로그인 폼 작성, 로그인 버튼 클릭시 서버에 인증 요청하기, 회원가입 폼 작성, 회원정보 입력 후 '가입하기' 클릭시 서버에 데이터 입력</dd>
          <dd>2. 백엔드(Node.js + Express) : 로그인 처리, JWT토큰 발급하기</dd>
          <dd>3. 데이터베이스(MYSQL) : DB입력/출력하기</dd>
          <dd>4. 보안 : 비밀번호는 bycrypt로 암호화되어 저장, JWT로 인증을 유지함.</dd>
        </dl>
        <br />
        <dl>
          <dt>1. 데이터베이스 테이블설계(member)</dt>
          <dd>
            CREATE TABLE users (                               <br />
              id INT AUTO_INCREMENT PRIMARY KEY,                <br />
              username VARCHAR(100) UNIQUE NOT NULL,                <br />
              password VARCHAR(255) NOT NULL,                          <br />
              datetime TIMESTAMP NOT NULL default CURRENT_TIMESTAMP   <br />
            )
            <br /><br />
          </dd>
          <dt>2. 데이터 입력 테스트, 회원정보 입력하기(INSERT INTO)</dt>
          <dd>
            INSERT INTO users VALUES('1', 'aaaaa', '1234', '2026-12-18');                 <br />
            INSERT INTO users VALUES('2', 'bbbbb', '1234', '2026-12-18');                <br />
            INSERT INTO users VALUES('3', 'ccccd', '1234', '2026-12-18');                <br />
            INSERT INTO users VALUES('4', 'ddddd', '1234', '2026-12-18');
            <br /><br />
          </dd>
          <dt>3. UI화면 설계 - 로그인/회원가입 폼 구현</dt>
        </dl>
      </article>
      
    </section>
  )
}

export default Login