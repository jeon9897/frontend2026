import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import { AlterContext } from '../AlterContext';

function Fruits() {
  //1. 상태 변수 선언
  const [data, setData] = useState([]);
  const {setFruitsCount} = useContext(AlterContext);

  const navigate = useNavigate();

  //2. 상품 리스트 조회(출력)
  //컴포넌트가 처음 렌더링될 때 useEffect에 의해 실행되어 데이터를 불러오고, 불러온 데이터를 state에 저장함. 이후 데이터가 로드되면 화면에 출력함.
  const loadData=()=>{
    //React비동기 통신
    axios
    //DB에서 json데이터를 불러온다.
    // .get('http://localhost:9070/fruits')
    .get('https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/fruits')
    //성공시 데이터를 변수에 저장
    .then(
      res=>{
        setData(res.data);
        setFruitsCount(res.data.length);
      }
    )
    //실패시 에러 출력
    .catch(err=>console.log(err))
  }

  //리액트훅인 useEffect를 사용하여 콤포넌트가 처음 마운트 되었을 경우에만 loadData()함수를 실행 함.
  //리액트의 생명주기 함수인 componentDidMount함수와 같다고 보면 된다.
  useEffect(()=>{ 
      loadData();
  },[]);

  //2. 상품삭제하기
  const deleteData = (num) => {
    if(window.confirm('정말 삭제하시겠습니까?')){
      axios
      //.delete(`http://localhost:9070/fruits/${num}`)
      .delete(`https://port-0-backend2026-mkvweaew5df78f72.sel3.cloudtype.app/fruits/${num}`)
      .then(()=>{
        alert('삭제가 완료 되었습니다.');
        loadData(); //데이터 삭제 후 목록을 다시 갱신해야 한다.
      })
      //실패일 경우 에러 출력
      .catch(err => console.log(err));
    }
  };

  //페이지네이션 구현하기
  const [currentPage, setCurrentPage] = useState(1); //초기값
  const itemPerPage = 7; //한페이지에 표시되는 게시글 개수

  //페이지 번호 출력 30개 / 7 = 5개 페이지가 나와야함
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

  //data배열 중 현재 페이지에 해당하는 부분만 잘라내서 가져옵니다.
  //const currentItems = data.slice(indexOffFirst, indexOfLast);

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
  const pageNumbers = Array.from({length:lastPage - startPage + 1}, (_,i)=>startPage+i);

  return (
    <section>
      <h2>3. Fruits DB 입력(C)/출력(R)/수정(U)/삭제(D)</h2>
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

      <div style={{'width':'360px'}}>
        <table>
          <caption>Fruits Data</caption>
          <thead>
            <tr>
              <th>No</th>
              <th>과일명</th>
              <th>가격</th>
              <th>색상</th>
              <th>생산지</th>
              <th>메뉴</th>
            </tr>
          </thead>
          <tbody>
            {
            //db데이터가 저장된 data변수를 map함수로 반복하여 출력을 한다.
            //data.map(item=>(
            currentItems.map(item=>(
              <tr key={item.num}>
                <td>{item.num}</td>
                <td>{item.name}</td>
                <td>{Number(item.price).toLocaleString()}</td>
                <td>{item.color}</td>
                <td>{item.country}</td>
                <td>
                  <button className="btn update_btn"onClick={()=>navigate(`/fruits/${item.num}`)}>수정</button>
                  
                  &nbsp;

                  <button className="btn del_btn"onClick={()=>{deleteData(item.num)}}>삭제</button>
                </td>
              </tr>
            ))           
          }
          </tbody>
        </table>

        {/* 상품등록 버튼 */}
        <div className="table_bottom">
          <button className="btn insert_btn" onClick={()=>navigate('/fruitscreate')}>상품등록</button>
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
            placeholder='과일명 검색'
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

      </div>
    </section>
  )
}

export default Fruits