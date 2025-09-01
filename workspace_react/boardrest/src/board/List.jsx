import React from "react";
import axios from "axios";// 서버에서 데이터만 가져올때 사용하는 객체
import {useState,useEffect} from "react";
import {data, useNavigate} from "react-router-dom"; //경로이동할때사용하는것

function List(props){
const [list, setList] = useState(null);
const navigate = useNavigate();

// List 컴포넌트가 생성될때 한번만 호출하도록 구성
  useEffect(() =>{
    axios.get('boardrest/list')
        .then((res) => {
          setList(res.data);
        })
        .catch((error) => {
          console.log("error:", error);
        });
  },[]);
  return(
    <table className="table table-hover">
      <thead>
      <tr>
        <th>글번호</th>
        <th>제목</th>
        <th>작성자</th>
      </tr>
      </thead>
      <tbody>
      {Array.isArray(list?.list) && list.list.map((dto) => {
          return <tr onClick={(event) => {
            navigate(`/read?bno=${dto.bno}`)
          }}>
            <td>{dto.bno}</td>
            <td>{dto.title}</td>
            <td>{dto.writerName}</td>
          </tr>
      })}
      </tbody>
      <tfoot>
      <tr>
        <button type="button" className="btn btn-primary" onClick={(event) => {
          navigate('/register');
        }}>글등록</button>
      </tr>
      </tfoot>
    </table>
  );
}

export default List;