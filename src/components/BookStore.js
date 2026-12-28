import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router';
import { AlterContext } from '../AlterContext';

function BookStore() {
  // 1. 상태변수 만들기
  const [data, setData] = useState([]); //기본값 비어있음

  const {setBooksCount} = useContext(AlterContext);
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1); //초기값
  const itemPerPage= 7; //한페이지에 표시되는 게시글 개수 

  //페이지 번호출력   30개 / 7 = 5개 페이지가 나와야
  const indexOfLast = currentPage * itemPerPage; 

  //현재 페이지의 첫 인덱스 번호를 계산 
  const indexOfFirst = indexOfLast - itemPerPage;

  //5. 검색기능추가
  //5-1 상태변수 추가하기
  const [inputKeyword, setInputKeyword] = useState('');

  //5-2 실제 검색에 사용될 키워드
  const [keyword, setKeyword] = useState('');

  //5-3 '검색'버튼 클릭시 호출되는 함수
  const handleSearch =()=>{
    setKeyword(inputKeyword); //검색어 변수에 저장
    setCurrentPage(1); //검색시 항상 1페이지부터
  }

  //5-4 검색어가 포함된 데이터만 필터링하기
  const filteredData = data.filter(item=>
    item.name.toLowerCase().includes(keyword.toLowerCase())
  );

  //검색 기능 추가 전에 작성한 내용 
  //data배열 중 현재 페이지에 해당하는 부분만 잘라내서 가져옵니다.
  //const currentItems = data.slice(indexOfFirst, indexOfLast);

  //전체 페이지수 구하기
  //const totalPage = Math.ceil(data.length/itemPerPage);

  //5-5 필터링된 데이터만 가져오기
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPage = Math.ceil(filteredData.length/itemPerPage);

  //5-6 검색어 입력하고 'enter'키를 누르면 검색실행하기
  const handleKeyDown=(e)=>{
    if(e.key==='Enter'){
      handleSearch();
    }
  }  

  //시작번호와 끝번호 계산하기
  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage + 4);

  //페이지 번호 배열
  const pageNumbers = Array.from({length:lastPage - startPage + 1}, (_,i)=> startPage+i);

  //2. 데이터를 비동기로 받아서 출력합니다.
  const loadData=()=>{
    axios//비동기 호출
    .get('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/bookstore') //해당 주소로 요청한 json데이터 파일 db에서 가져옵니다.
    // .get('http://localhost:9070/bookstore') //해당 주소로 요청한 json데이터 파일 db에서 가져옵니다.
    .then(res=>{ //성공시 내용 작성
      setData(res.data); //데이터 저장
      setBooksCount(res.data.length);
    })
    .catch( //실패시 내용 작성
      err=>console.log(err)
    ) 
  }

  //3. 데이터를 한번만 요청하여 받는다. (useEffect를 사용하여 콤포넌트 생명주기에서 데이터를 한번만 불러와야 합니다.)
  useEffect(()=>{
    loadData(); //비동기 방식으로 함수를 실행
  }, []);

  //4. 해당 데이터 삭제하기
  const deleteData=(code)=>{
    if(window.confirm('정말로 삭제하시겠습니까?')){
      axios
      .delete(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/bookstore/${code}`)
      .then(()=>{
        alert('해당 데이터가 삭제되었습니다.');
        loadData(); //삭제후 다시 데이터 목록을 갱신합니다.
      });
    }
  }

  return (
    <section>
      <h2>2. BookStore DB 입력(C)/출력(R)/수정(U)/삭제(D)</h2>
      <p>* MYSQL DB에 있는 자료를 출력(SELECT)하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE)하기를 실습 응용한다. - CRUD</p>
      <p>* 검색기능 : 검색어를 입력 후 '검색'버튼을 클릭하면 검색이 되도록하고, 'Enter'키를 눌러도 검색이 되도록 함.</p>
      <p>* 초기화 버튼 : '초기화'버튼 클릭시 검색입력 박스에 내용이 초기화 되도록 함.</p>
      <br></br>

      <h3>기능 추가 사항</h3>
      <ol>
        <li>1. create메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.</li>
        <li>2. update메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함.</li>
        <li>3. delete메뉴 : 해당 id값에 일치하는 자료 삭제 요청(axios.delete)</li>
        <li>4. 삭제 후 목록 다시 불러오기(자동 갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값을 불러와 ConText표시하기</li>
      </ol>

      <table>
        <caption>BOOKS DB입력/출력/삭제/수정</caption>
        <thead>
          <tr>
            <th>코드</th>
            <th>서점명</th>
            <th>지역1</th>
            <th>지역2</th>
            <th>지역3</th>
            <th>주문개수</th>
            <th>주문자</th>
            <th>주문자 연락처</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
          {/* backend에서 db요청하여 json데이터 형식으로 결과를 받아 map함수로 출력을 합니다. */}
          {
            // data.map(item=>(
            currentItems.map(item=>(
              <tr key={item.code}>
                <td>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.area1}</td>
                <td>{item.area2}</td>
                <td>{item.area3}</td>
                <td>{Number(item.book_cnt).toLocaleString()}</td>
                <td>{item.owner_nm}</td>
                <td>{item.tel_num}</td>
                <td>
                  <button className="btn update_btn" onClick={()=>navigate(`/bookstore/${item.code}`)}>수정</button>
                  &nbsp;
                  <button className="btn del_btn" onClick={()=>deleteData(item.code)}>삭제</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>

      {/* 1. 상품등록하기 */}
      <div className="table_bottom">
        <button className="btn insert_btn" onClick={()=>navigate('/bookstorecreate')}>상품등록</button>
      </div>

      {/* 2. 페이지네이션 */}
      <div className="pagination" style={{textAlign:'center',width:'760px'}}>
       {/* 이전버튼 */}
        {currentPage>1?<button onClick={()=> setCurrentPage(currentPage-1)}
          style={{
            marginRight: '5px',
            backgroundColor:'#4caf50',
            color:'#fff',
            padding: '5px 8px',
            borderRadius: '4px'
          }}
          >이전</button>:<button
            style={{
            marginRight: '5px',
            backgroundColor:'#f0f0f0',
            color:'#000',
            padding: '4px 8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
          >이전</button>}
          &nbsp;

      {/* pageNumbers 배열출력 */}
      {pageNumbers.map(number=>(
        <button key={number}
          style={{
            marginRight: '5px',
            backgroundColor: currentPage === number ? '#4caf50' : '#f0f0f0',
            color: currentPage === number ? '#fff' : '#000',
            padding: '5px 10px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
          onClick={()=>setCurrentPage(number)}
          >{number}
        </button>
      ))}

      {/* 다음버튼 */}
        {currentPage<totalPage?<button onClick={()=>setCurrentPage(currentPage+1)}
          style={{
            marginRight: '5px',
            marginLeft:'2px',
            backgroundColor:'#4caf50',
            color:'#fff',
            padding: '5px 8px',
            borderRadius: '4px'
          }}
          >
          다음
        </button>:<button
          style={{
            marginLeft: '5px',
            backgroundColor:'#f0f0f0',
            color:'#000',
            padding: '4px 8px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        >다음</button>
        }
      </div>

      {/* 3. 검색기능 */}
      <div className="search_box">
        <input type="search" 
          placeholder='서점명 검색'
          value={inputKeyword}
          onChange={(e)=> setInputKeyword(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            width: '250px',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
        {/* 검색버튼 */}
        <button
          onClick={handleSearch}
          style={{
            marginLeft: '10px',
            padding: '4px 15px',
            border: '2px solid #b36703',
            borderRadius: '4px',
            backgroundColor: '#b36703',
            color: '#fff',
            cursor: 'pointer',
            transform:'translateY(2px)'
          }}>검색</button>
      </div>
    </section>
  )
}

export default BookStore