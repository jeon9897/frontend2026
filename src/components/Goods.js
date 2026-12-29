import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';

//전역변수 가져오기
import { AlterContext } from '../AlterContext';

function Goods() {
  //json 데이터 값, url주소값 변수
  const [data, setData] = useState([]); //json데이터 파일을 담기 위한 변수
  const {setGoodsCount} = useContext(AlterContext);

   const navigate = useNavigate(); //url주소를 가져오기 위함.
  
  //1. 상품 리스트 조회하기(출력)
  const loadData=()=>{
    axios
    //DB에서 json데이터를 불러온다.
    //.get('http://localhost:9070/goods')
    .get('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/goods')
    //성공시 데이터를 변수에 저장
    .then(
      res=>{
        setData(res.data);
        setGoodsCount(res.data.length);
      }
    )
    //실패시 에러 출력
    .catch(err=>console.log(err))
  }

  //2. useEffect로 loadData한번만 불러오기
  useEffect(()=>{
    loadData();
  },[])

  //3. 삭제를 위한 함수 - 사용자가 선택한 데이터 g_code값에 해당하는 데이터 삭제하기
  const deleteData=(g_code)=>{ //매개변수로 g_code값을 받는다.
    if(window.confirm('정말 삭제하시겠습니까?')){
      axios //서버에 delete 요청을 전송
      .delete(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/goods/${g_code}`)
      //.delete(`http://localhost:9070/goods/${g_code}`)
      .then(()=>{ //통신이 성공일 경우 아래 내용을 실행함
        alert('데이터가 성공적으로 삭제되었습니다.');
        loadData(); //데이터 삭제가 이루어 지면 목록을 다시 갱신해야합니다.
      })
      //통신이 실패일 경우 아래 내용을 실행함.
      .catch(err=>console.log(err));
    }
  };

  //페이지네이션 구현하기
  const [currentPage, setCurrentPage] = useState(1); //초기값
  const itemPerPage = 5; //한페이지에 표시되는 게시글 개수

  //4. 페이지 번호
  //현재 게시물 개수 36/5 = 7  = 총 8개 페이지가 나와야함
  // const indexOfLast = currentPage * itemPerPage;
  //현재 페이지의 첫 인덱스 번호를 계산 10-5=5
  const indexOfFirst = (currentPage - 1) * itemPerPage;

  const indexOfLast = indexOfFirst + itemPerPage;
  
  //data배열 중 현재 페이지에 해당하는 부분만 잘라냅니다.
  //const currentItems = data.slice(indexOfFirst, indexOfLast);

  //전체페이지 수 totalpage = Math.ceil(13/5)=3, 무조건 올림
  //const totalPage = Math.ceil(data.length/itemPerPage);

  //검색 기능을 위한 상태변수 추가
  //검색 입력용(타이핑용)
  const [inputKeyword, setInputKeyword] = useState('');

  //실제 검색에 사용될 키워드
  const [keyword, setKeyword] = useState('');

  //검색버튼 클릭시 실행되는 함수
  const handleSearch =()=>{
    setKeyword(inputKeyword); //검색어 확정 저장
    setCurrentPage(1); //검색시 항상 1 페이지부터 
  }

  //검색어가 포함된 데이터만 필터링하기
  const filteredData = data.filter(item=> item.g_name.toLowerCase().includes(keyword.toLowerCase()));

  // 검색어 입력하고 'enter'키를 눌러도 검색기능이 동작되도록 합니다.
  const handleKeyDown=(e)=>{
    if(e.key==='Enter'){
      handleSearch();
    }
  }

  //검색시 해당 데이터를 다시 저장함.
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPage = Math.ceil(filteredData.length / itemPerPage);

  //시작번호와 끝번호를 계산해야
  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage + 4);

  //페이지 번호 배열
  const pageNumbers = Array.from({length:lastPage - startPage + 1}, (_,i)=>startPage+i);

  return (
    <section>
      <h2>1. Goods DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
      <p>MySQL DB에 있는 자료를 출력(SELECT)하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE) 실습하기 - C,R,U,D</p>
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
        <thead>
          <tr>
            <th>코드번호</th>
            <th>상품명</th>
            <th>상품가격</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
          {/* {map함수로 데이터 출력} */}
          {
            // data.map(item=>(
              currentItems.map(item=>(
                <tr key={item.g_code}>
                  <td>{item.g_code}</td>
                  <td>{item.g_name}</td>
                  <td>
                    {/* 가격정보에 천단위 구분기호(,)를 추가 */}
                    {Number(item.g_cost).toLocaleString()}
                  </td>
                  <td>
                    <button className="btn update_btn" onClick={()=>navigate(`/goods/${item.g_code}`)}>수정</button>&nbsp;
                    <button className="btn del_btn" onClick={()=>deleteData(item.g_code)}>삭제</button>
                  </td>
                </tr>
            ))
          }
        </tbody>
      </table>
      
      {/* 1. 상품등록하기  */}
      <div className="table_bottom">
        <button className="btn insert_btn" onClick={()=>navigate(`/goodscreate`)}>상품등록</button>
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
          placeholder='상품명 검색'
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

export default Goods