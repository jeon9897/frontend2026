import React, {useState, useEffect, useContext}from 'react';
import axios from 'axios';
import newIcon from './assets/images/icon_new.gif';

// 전역변수 가져오기
import {AlterContext} from '../AlterContext';

function QuestionList() {
  //1. 가져올 데이터 변수 선언
  const [data, setData] = useState([]);

  const {setQuestionCount} = useContext(AlterContext);

  //페이지 번호 초기값
  const [currentPage, setCurrentPage] = useState(1); //초기값
  const itemPerPage = 5; //한 페이지에 보여질 게시물 개수 

  //현재 게시물 개수 15*5 = 3 페이지가 나와야
  const indexOfLast = currentPage * itemPerPage;

  //현재 페이지의 인덱스 번호를 계산 
  const indexOfFirst = indexOfLast - itemPerPage;

  //data배열 중 현재 페이지에 해당하는 부분만 잘라서 변수에 담습니다.
  //페이지 번호 클릭시 5개의 데이터만 잘라서 목록으로 표시한다.
  const currentItems = data.slice(indexOfFirst, indexOfLast);

  //전체 페이지수 totalpage = Math.ceil(13/5)=3, 무조건 올림
  const totalPage = Math.ceil(data.length/itemPerPage);

  //시작번호와 끝번호를 계산합니다
  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage + 4);

  //페이지 번호 배열(1~5를 동적으로 변경되게 합니다. 또는 totalPage까지 제한 가능)
  const pageNumbers = Array.from({length:lastPage-startPage+1}, (_,i)=> startPage+i);

  //2. 문의하기 DB에 등록된 글 조회하여 가져오기
  const loadData = () =>{
    axios
    .get('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/api/question')
    //.get('http://localhost:9070/api/question')
    .then(res=>{
      setData(res.data);
      setQuestionCount(res.data.length);
    })
    .catch(err=>console.log(err))
  }

  //3. 현재 콤포넌트 실행시 한번만 데이터 불러오기
  useEffect(()=>{
    loadData();
  },[]) //[]빈 배열일 경우 loadData 한번만 불러옴.

  //4. 날짜 데이터에서 시간을뺀 날짜만 표시하기 위한 함수
  const formatDate=(date)=>{
    const d = new Date(date);

    return d.toLocaleDateString('Ko-KR'); //국내(한국)를 기준으로 날짜를 표시해줌.
  }

  //5. 오늘 날짜인 경우에만 'new'아이콘 나오게 하기
  const today = new Date().toLocaleDateString('Ko-KR');
  // 로컬 시간대 기준이면 아래 헬퍼 사용


  return (
    <section>
      <h2>관리자 페이지 - 문의하기</h2>
      <table className="qna_table">
        <thead>
          <tr>
            <th>No.</th>
            <th>이름</th>
            <th>연락처</th>
            <th>이메일</th>
            <th>문의내용</th>
            <th>접수일</th>
          </tr>
        </thead>

        {/* 비동기로 백엔드에서 가져온 data 출력하기 */}
        <tbody>
          {
            // data.map(item=>(
            currentItems.map(item=>(
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td>
                  {/* 방법 1. 자바스크립트 생략기호 나오게 하기 */}
                  {item.content?.length > 40
                    ? `${item.content.slice(0, 40)}...`
                    : item.content}

                  {formatDate(item.date) === today && (
                    <img src={newIcon} alt="신규글" className="icon_new" />
                  )}

                  {
                  /* 조건부 렌더링 공식을 사용하여
                    현재 날짜인 경우에만 'new'아이콘 삽입

                    조건부렌더링 => 조건식&&참인값
                    삼항조건연산자 => 조건식?참인값:거짓값;

                    현재 날짜(today)를 구해서 가져와야함 
                  */}

                  {/* 
                    방법2. css로 문단영역을 고정시키고, 생략기호 나오게 합니다.
                    <p>
                      {formatDate(item.date)===today&&(<img src={newIcon} alt="신규글" className="icon_new" />)}
                    </p> 
                  */}

                </td>
                <td>{formatDate(item.date)}</td>
              </tr>
            ))
          }
        </tbody>
      </table>

      {/* 페이지네이션 */}
      <div className="pagination" style={{textAlign:'center', width:'760px',paddingTop:'20px'}}>

        {/* 이전버튼 */}
        {currentPage>1?<button onClick={()=>setCurrentPage(currentPage-1)}
          style={{marginRight:'5px',
            backgroundColor:"#4caf50",
            color:'#fff',
            padding: '5px 8px',
            borderRadius: '4px'
          }}
        >이전</button>:<button
          style={{
            marginLeft: '5px',
            backgroundColor:'#f0f0f0',
            color:'#000',
            padding: '4px 8px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        >이전</button>} &nbsp;

        {pageNumbers.map(number=>(
          <button key={number}
            style={{
              marginRight:'5px',
              backgroundColor:currentPage ===number?'#4caf50':'#f0f0f0',
              color:currentPage===number?
              '#fff':'#000',
              padding:'6px 12px',
              border:'1px solid #ccc',
              borderRadius:'4px'
            }}
            onClick={()=>setCurrentPage(number)}
          >{number}</button>
        ))}

        {/* 다음 버튼 */}
        {currentPage<totalPage?<button onClick={()=>setCurrentPage(currentPage+1)}
          style={{
            marginRight: '5px',
            marginLeft:'2px',
            backgroundColor:'#4caf50',
            color:'#fff',
            padding: '5px 8px',
            borderRadius: '4px'
          }}
        >다음</button>:<button
          style={{
              marginLeft: '5px',
              backgroundColor:'#f0f0f0',
              color:'#000',
              padding: '4px 8px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
        >다음</button>}
      </div>

      <div>
        검색폼
      </div>
    </section>
  )
}

export default QuestionList