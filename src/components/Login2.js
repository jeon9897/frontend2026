import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import {Link, useNavigate} from 'react-router';
import { AlterContext } from '../AlterContext';

function Login2() {
  //1. 상태변수 선언
  const [form, setForm] = useState({
    username:'', //아이디를 저장하기 위한 변수
    password:'' //패스워드를 저장하기 위한 변수
  });
  const {setLogin2Count} = useContext(AlterContext);

  const navigate = useNavigate();
  const [error, setError] = useState(''); //에러 변수

  //가입자수 조회 (전용 count API)
  const loadData=()=>{
    axios
    .get('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/api/users2/count')
    //.get('http://localhost:9070/api/users2/count')
    .then(
      res=>{
        setLogin2Count(res.data.count);
      }
    )
    //실패시 에러 출력
    .catch(err=>console.log(err))
  }

  useEffect(()=>{ 
    loadData();
  },[]);

  //2. 입력시 발생되는 함수
  const handleChange=(e)=>{
    setForm({
      ...form, //기존 폼 배열에 새로운 값 추가
      [e.target.name]:e.target.value
    });
  }

  //3. 로그인 버튼 클릭시 실행되는 함수
  const handleSubmit= async e =>{
    e.preventDefault(); //새로고침 방지
    try{
      const res = await axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/login2', form);
      //const res = await axios.post('http://localhost:9070/login2', form);

      //사용자 인증이 끝나면 '토큰'을 발급합니다.
      localStorage.setItem('token', res.data.token);
      
      //사용자 아이디 저장
      localStorage.setItem('username', form.username);

      alert('로그인 성공');
      navigate('/');
    }catch(error){ //실패시 내용
      setError('로그인 실패 : 아이디와 패스워드를 다시 확인하세요.');
    }
  }

  return (
    <section className="login_container">
      <p style={{textAlign:'center',paddingBottom:'14px'}}>회원가입시 '아이디', '패스워드', '이메일 주소', '연락처'까지 추가하여 구현하기<br /> 
      로그인시 메인페이지로 이동하여 상단에 '로그인 아이디' 표시하고('로그아웃' 메뉴 표시됨),<br /> '로그아웃' 메뉴 클릭시 세션정보 삭제하고 '로그인'메뉴로 변경하기
      </p>
      <form onSubmit={handleSubmit} className="login-container">
        <h2 className="title2">Login2 - 로그인 / 회원가입 폼 구현</h2>
        <p>
          <label htmlFor="username">아이디 : </label>
          <input type="text" 
            name="username"
            id="username"
            className="input-box"
            value={form.username}
            placeholder='아이디를 입력하세요.'
            onChange={handleChange}
          />
        </p>
        <p>
          <label htmlFor="password">패스워드 : </label>
          <input type="password"
            name="password"
            id="password"
            value={form.password}
            className="input-box"
            placeholder='패스워드를 입력하세요.'
            onChange={handleChange}
          />
        </p>

        <p>
          <input type="submit" className="btn login_btn2"
            value="로그인" 
          />
        </p>

        {error&&<p style={{color:'red'}}>{error}</p>}

        <p>
          <Link to='/'>아이디 찾기</Link> |&nbsp;
          <Link to='/'>비밀번호 찾기</Link> |&nbsp; 
          <Link to="/register2">회원가입</Link>
        </p>

        <br />

        <h3>간편 가입</h3>
        <ul className="sns_login">
          <li><img src={`${process.env.PUBLIC_URL}/images/naver_login.png`} alt="로그인 이미지" /></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/kakao_login.png`} alt="로그인 이미지" /></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/google_login.png`} alt="로그인 이미지" /></li>
        </ul>
      </form>

      {/* 구현 프로세스 설명 */}
      <div className="explanation"><br /><br />
        <p>카카오 로그인 버튼 url : https://developers.kakao.com/tool/resource/login</p>
        <p>네이버 로그인 버튼 url : https://developers.naver.com/docs/login/bi/bi.md</p>
        <p>구글 로그인 버튼 url : https://developers.google.com/identity/branding-guidelines</p><br /><br />

        <h3>프론트엔드(React)에서 처리</h3>
        <p>1. 로그인 폼 양식을 작성하고, '회원가입'을 클릭하면 회원가입 페이지(join2)로 이동</p>
        <p>2. 회원 가입시 '아이디(username)', '비밀번호(password)', '전화번호(tel)', '이메일(email) 주소'를 입력하여 '회원가입'을 할 수 있도록 한다.</p>
        <p>3. 사용자가 '아이디' '패스워드'를 입력하여 '로그인' 버튼 클릭시 서버측에 '인증요청'하여 로그인 처리하기</p><br /><br />

        <h3>백엔드(Backend = Node.js + Express)에서 처리</h3>
        <ul>
          <li>1. 회원가입 폼에서 사용자가 입력한 username, password, tel, email 주소 값을 받아서 검사하고, 이상없으면 db에 입력하여 '가입완료' 처리를 합니다.</li>
          <li>2. 로그인 폼에서 사용자가 입력한 username, password를 받아서 db조회하여 일치하는지 여부에 따라 로그인 처리를 하고 'JWT토큰'을 발급합니다.</li>
          <li>3. 데이터베이스(MYSQL) : 사용자 정보를 저장/조회</li>
          <li>4. 보안 : 비밀번호는 bycrypt로 암호화, JWT로 인증을 유지합니다.</li>
        </ul><br /><br />

        <h3>용어 설명</h3>
        <ul>
          <li>- express : 웹 서버 프레임워크</li>
          <li>- cors : 크로스 도메인 요청을 허용</li>
          <li>- mysql : MySQL 데이터베이스 연결을 위한 라이브러리(npm i mysql)</li>
          <li>- bcrypt : 사용자가 입력한 패스워드를 해시 처리(npm i bcrypt)</li>
          <li>- jsonwebtoken : JWT 토큰 생성 및 검증 (npm i jsonwebtoken)</li>
          <li>- app : Express 앱 객체 생성</li>
          <li>- port : 서버가 열릴 포트 번호(통화하기 위한 상대방 전화번호와 같다.)</li>
          <li>- SECRET_KEY : JWT 서명 시 사용할 비밀 키</li>
          <li>- express.json() : JSON형식의 요청 본문을 파싱</li>
          <li>- bycrypt.compare : 사용자가 입력한 비밀번호와 DB비밀번호 비교할 때</li>
        </ul>
        <br/><br/>
        <h3>users2 테이블 설계</h3>
        <p>
          CREATE TABLE users2( <br />
            id INT PRIMARY KEY AUTO_INCREMENT, <br />
            username VARCHAR(100) UNIQUE NOT NULL, <br />
            password VARCHAR(255) NOT NULL, <br />
            email VARCHAR(255) NOT NULL, <br />
            tel VARCHAR(255) NOT NULL, <br />
            datetime timestamp NOT NULL DEFAULT <br />
            current_timestamp <br />
          )
        </p>
      </div>
    </section>
  )
}

export default Login2