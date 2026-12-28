import React from 'react'

function Noodle() {
  return (
    <section>
      <h2>4. Noodle DB 입력(C)/출력(R)/수정(U)/삭제(D)</h2>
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
    </section>
  )
}

export default Noodle