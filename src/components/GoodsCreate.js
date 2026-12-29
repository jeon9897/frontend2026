import React, {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router';

function GoodsCreate() {
  //1. 상태값을 관리하기 위한 함수
  const [form, setForm] = useState({
    g_code:'',
    g_name:'',
    g_cost:''
  });

  const navigate = useNavigate();

  //2. 사용자가 값을 입력박스에 입력을 하면 발생되는 함수 == 값을 저장
  const handleChange=(e)=>{
    setForm({
      ...form, //기존 배열값에 새로운 값을 추가합니다.
      [e.target.name]:e.target.value
    });
  };

  //3. 사용자가 '상품등록' 버튼 클릭시 호출되는 함수
  const handleSubmit=(e)=>{
    e.preventDefault(); //새로고침 막기

    //비동기함수로 backend에 자료를 넘겨서 답장을 받습니다.
    //axios.post('http://localhost:9070/goods', form)
    axios.post('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/goods', form)
    .then(()=>{ //통신이 성공적으로 이루어지면
      alert('상품 등록이 완료되었습니다.');
      navigate('/goods'); //상품목록 페이지로 이동하기.
    })
    .catch(err=>console.log(err)) //상품등록 실패시 콘솔모드에 에러 출력
  }

  return (
    <section>
      <h2>Goods DB입력을 위한 페이지</h2>

      <form name="상품등록" onSubmit={handleSubmit}>
        <p>
          <label htmlFor="g_code">상품코드 : </label>
          <input type="text"  name="g_code" 
            value={form.g_code}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="g_name">상품명 : </label>
          <input type="text" name="g_name" 
            value={form.g_name}
            onChange={handleChange}
            required
          />
        </p>
        <p>
        <label htmlFor="g_cost">상품가격 : </label>
        <input type="number" name="g_cost" 
          value={form.g_cost}
          onChange={handleChange}
          required
        />
        </p>

        <div className="form_btn">
          <button type="submit" className="btn write_btn">신규 상품 등록</button>
        </div>
      </form> 
    </section>
  )
}

export default GoodsCreate