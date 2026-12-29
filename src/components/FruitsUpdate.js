import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigate, useParams} from 'react-router';

function FruitsUpdate() {
  //1. 변수선언
  const {num} = useParams(); //받아온 num값

  const [form, setForm] = useState({
    num :'',
    name:'',
    price:'',
    color:'',
    country:''
});

  const navigate = useNavigate();

  //2. 백엔드 서버측으로 넘길 데이터를 통신해서 성공, 실패여부를 출력합니다.
  useEffect(()=>{
    axios.get(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/fruits/${num}`)
    // axios.get(`http://localhost:9070/fruits/${num}`)
    .then(res=>{ //성공이면
      console.log('서버 응답 값 : ', res.data);
      setForm(res.data);
    })
    //실패이면
    .catch(err=> console.log('조회 오류 : ', err));
  },[num]);

  const handleChange=(e)=>{
    setForm({
      ...form, //입력한 값을 각각 저장
      [e.target.name]:e.target.value
    });
  }

  //3. 수정하기 버튼 클릭시 해당 내용 전송을 위한 함수
  const handleSubmit=(e)=>{
    e.preventDefault();
    axios.put(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/fruits/${num}`, {
    //axios.put(`http://localhost:9070/fruits/${num}`, {
      name:form.name, //과일명
      price:form.price, //가격
      color:form.color, //색상
      country:form.country, //원산지
    })
    .then(()=>{
      alert('상품정보가 수정 완료되었습니다.');
      navigate('/fruits');
    })
    .catch(
      err => console.log('수정실패 : ', err)
    )
  }

  return (
    <section>
      <h2>3. Fruits 데이터 수정(업데이트)을 위한 문서입니다.</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="num">No : </label>
          <input 
            id="num"
            name="num"
            value={form.num}
            readOnly
          />
        </p>
        <p>
          <label htmlFor="name">과일명 : </label>
          <input 
            id="name"
            name="name"
            onChange={handleChange}
            value={form.name}
          />
        </p>
        
        <p>
          <label htmlFor="price">상품 가격 : </label>
          <input 
            type="number"
            id="price"
            name="price"
            onChange={handleChange}
            value={form.price}
          />        
        </p>
        <p>
          <label htmlFor="color">색상 : </label>
          <input 
            id="color"
            name="color"
            onChange={handleChange}
            value={form.color}
          />
        </p>
        
        <p>
          <label htmlFor="country">원산지 : </label>
          <input 
            id="country"
            name="country"
            onChange={handleChange}
            value={form.country}
          />
        </p>
        <button type="submit">수정하기</button>
      </form>
    </section>
  )
}

export default FruitsUpdate