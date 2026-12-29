import React, {useState} from 'react';
import axios from 'axios';

function Join() {
  // 1.  상태변수 선언
  const [form, setForm] = useState({
    username:'', //아이디
    password:'', //패스워드
    confirmPassword:'' //패스워드 확인
  });

  //에러시 출력을 위한 변수
  const [error, setError] = useState(''); 

  //성공시 출력을 위한 변수
  const [success, setSuccess] = useState('');

  //2. 입력폼에 사용자가 입력한 내용을 변수에 담기
  const handleChange=(e)=>{
    setForm({ //id, pw를 입력하면 각각 해당 변수에 저장을 합니다.
      ...form, //기존 폼내용에 데이터를 추가로 저장
      [e.target.name]:e.target.value //id, pw를 저장
    })
    setError(''); //에러 초기화
    setSuccess(''); //성공 초기화
  }

  //3. '가입하기' 버튼 클릭시 유효성 검사를 하여 모든 내용을 서버로 전송하게 하기
  const handleSubmit = async e =>{
    e.preventDefault(); //새로고침 방지

    //유효성검사
    if(!form.username.trim()){ //아이디가 없다면
      setError('아이디를 입력하세요.');
      return;
    }
    if(form.password.length<4){ //패스워드가 4자 이상으로 작성하도록
      setError('비밀번호는 4자 이상으로 입력하세요.');
      return;
    }
    //비밀번호1, 비밀번호2가 맞는지 확인
    if(form.password !== form.confirmPassword){
      setError('비밀번호가 맞지 않습니다. 다시 확인하세요.');
      return;
    }

    //위 유효성 검사 3가지가 모두 통과되면
    //백엔드 서버에 username, password를 넘긴다.
    try{
      await axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/register',{
      //await axios.post('http://localhost:9070/register',{
        username:form.username,
        password:form.password
      });

      setSuccess('회원가입이 완료되었습니다.')

      //전송이 끝나면 기존 값은 초기화합니다.
      setForm({
        username:'', //아이디값 초기화
        password:'', //패스워드값 초기화
        confirmPassword:'' //패스워드 확인 값 초기화
      })
    }catch(err){ //통신이 실패하면 아래 내용을 출력
      setError(err.response?.data?.error ||'회원가입 실패');
    }
  };

  return (
    <section className="login-container">
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username">아이디 : </label>
          <input type="text" 
            id="username"
            className="input-box"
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
            id="password"
            name="password"
            className="input-box"
            placeholder='비밀번호'
            value={form.password}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="confirmPassword">패스워드 확인 : </label>
          <input type="password" 
            id="confirmPassword"
            name="confirmPassword"
            className="input-box"
            placeholder='비밀번호 확인'
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <button type="submit" className="btn join_btn">회원가입</button>
        </p>
        {/* 회원가입시 에러가 나면 빨강색으로 문자 출력 */}
        {error&&<p style={{color:"#ff0000"}}>{error}</p>}

        {/* && 조건부 렌더링 공식 : 조건에 맞으면 실행 */}

        {/* 회원가입이 성공이면 초록색 문자로 출력 */}
        {success&& <p style={{color:"#00ff00"}}>{success}</p>}
      </form>
    </section>
  )
}

export default Join