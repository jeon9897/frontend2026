import React, {useState} from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios'; //비동기 통신 모듈
import '../question.css';
import QuestionList from './QuestionList';

function Question() {
  // 1. 상태변수 선언
  const [formData, setFormData] = useState({
    name:'',
    phone:'',
    email:'',
    content:''
  });

  const navigate = useNavigate(); // navigate변수 (페이지 이동)

  const [agree, setAgree] = useState(false); //기본값 false

  // 2. 사용자가 입력양식에 값을 입력하면 발생되는 함수
  const handleChange =(e)=>{
    const {name, value} = e.target;
    setFormData(prev=>({
      ...prev,
      [name]:value //name속성값을 각각 저장합니다.
    }))
  }

  // 3. 문의하기 버튼 클릭시 값을 backend측에 전송
  const handleSubmit=(e)=>{
    //1. 새로고침 방지
    e.preventDefault(); 

    //2. 개인정보처리방침에 동의여부 체크
    if(!agree){ //체크박스에 체크를 하지 않았다면
      alert('개인정보처리방침에 동의해주세요.');
      return;
    }

    //3. 백엔드 서버에 데이터 입력요청처리(비동기로~ 보내기)
    //데이터 입력(post), 출력(get), 수정(put), 삭제(delete)
    axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/api/question', formData)
    //axios.post('http://localhost:9070/api/question', formData)
     //성공시 실행할 내용
    .then( ()=>{
      alert('문의사항이 접수되었습니다.');
      setFormData({ //입력한 데이터는 모두 비워줍니다.
        name:'',
        phone:'',
        email:'',
        content:''
      });
      navigate('/question'); //문의접수가 끝나면 이동할 페이지경로
    })
    .catch( //실패시 실행할 내용
      err=>console.log(err)  //콘솔모드에 에러 출력하기
    )
  }

  //개발순서 : 상태 변수선언 > 함수선언 > 호출하여 내용 실행 > 결과전송 

  return (
    <div>
      <section>
        <h2>Question</h2>
        <form className="qna_form" onSubmit={handleSubmit}>
          <div className="qna">
            <h3>정성을 다해 답변을 해드리겠습니다.</h3>
            <div className="left_form">
              <p>
                <label htmlFor="name">성함</label>
                <input type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  placeholder='성함을 입력해주세요.'
                  onChange={handleChange}
                  required
                />
              </p>
              <p>
                <label htmlFor="phone">전화번호</label>
                <input type="number" 
                  id="phone"
                  name="phone"
                  onChange={handleChange}
                  placeholder='예)01012345678'
                  value={formData.phone}
                  required
                />
              </p>
              <p>
                <label htmlFor="email">이메일</label>
                <input type="email" 
                  id="email"
                  name="email"
                  onChange={handleChange}
                  placeholder='이메일 주소를 입력하세요.'
                  value={formData.email}
                  required
                />
              </p>
            </div>

            {/* 문의내용 */}
            <div className="right_form">
              <p>
                <label htmlFor="">문의 내용</label>
                <textarea 
                  cols="30" rows="10"
                  name="content"
                  onChange={handleChange}
                  placeholder='문의 내용을 입력하세요.'
                  value={formData.content}
                  required
                >
                </textarea>
              </p>
            </div>

            {/* 동의하기 체크박스, 전송버튼 */}
            <div className="agree">
              <input type="checkbox"
                id="agree"
                checked={agree}
                onChange={(e)=>setAgree(e.target.checked)}
              />
              <label htmlFor="agree">
                개인정보 처리방침에 동의합니다.
              </label>

              <button type="submit" className="submit_btn">SEND</button>
            </div>
          </div>
        </form>
      </section>

      <QuestionList />
    </div>
  )
}

export default Question