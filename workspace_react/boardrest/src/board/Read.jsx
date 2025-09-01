import React from "react";
import axios from "axios";
import {useState,useEffect} from "react";
import {useLocation} from "react-router-dom"; //주소창에있는 내용을 가져올때 사용하는훅
import {useNavigate} from "react-router-dom";
import dayjs from "dayjs";


function Read(props){


  const [dto, setDto] = useState({bno:'',title:'',content:'',writer:'',regDate:'',modDate:''});
  const location = useLocation();

  const navigate = useNavigate();


  const formatDate = (dateString) => {
  if (!dateString) return'';

  const date = new Date(dateString);
  //유효한날짜인지 확인
    if (isNaN(date.getTime())) return '';

    const year = date.getFullYear();//4자리 연도가 리턴
    const month = String(date.getMonth() + 1).padStart(2, '0');
    //자바스크립트에서 월은 -~11을 리턴하므로 1을 더해야 합니다
    //padStart는 두자리로 변경하는데 비어있는곳을 두번째 파라미터(0)으로 채웁니다
    const day = String(date.getDate()).padStart(2,'0');

    const hour = String(date.getHours()).padStart(2,'0');
    const min = String(date.getMinutes()).padStart(2,'0');

    return `${year}-${month}-${day} ${hour}:${min}`;
};


  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    console.log(location);
    console.log(queryParams.toString());
    const  bno = queryParams.get('bno'); //쿼리스트링에서 bno값저장

    axios.get(`/boardrest/read?${queryParams.toString()}`)
        .then((res) => {
          setDto(res.data);
          console.log(res.data)
        })
        .catch((error) => {
          console.log("error:", error);
        });

  },[]);

  const handleClickDelete = () => {
    const confirmed = window.confirm("삭제하시겠습니까?");
    if (!confirmed) return;
    axios.post(`/boardrest/remove`, dto.bno,{
      headers: {
        'content-Type' : 'application/json'
      }
    })
        .then((res) => {
          alert(res.data);
          //삭제가 성공되는 리스트로 이동
          navigate('/');
        })
        .catch((error) => {
          console.log('error:', error);
        });
  };

  return(
      <div>
        {dto && (
            <div>
              <h1 className="my-3">Guestbook Read Page</h1>
              <div className="form-group">
                <label htmlFor="bno">bno</label>
                <input type="text" className="form-control" id="bno" name="bno" placeholder="bno" value={dto.bno}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="title">title</label>
                <input type="text" className="form-control" id="title" name="title" placeholder="Title"
                       value={dto.title}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="content">content</label>
                <textarea className="form-control" id="content" name="content" placeholder="Content"
                          readOnly
                          value={dto.content}
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="writer">writer</label>
                <input type="text" className="form-control" id="writer" name="writer" placeholder="Writer"
                       value={formatDate(dto.writerName)}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="regDate">regDate</label>
                <input type="text" className="form-control" id="regDate" name="regDate" placeholder="regDate"
                       value={dayjs(dto.regDate).format('YYYY-MM-DD HH:mm')}
                       readOnly/>
              </div>

              <div className="form-group my-4">
                <label htmlFor="modDate">modDate</label>

                <input type="text" className="form-control" id="modDate" name="modDate" placeholder="modDate"
                       value={formatDate(dto.modDate)}
                       readOnly/>
              </div>
          </div>
          )}
          <button type="button" className="btn btn-primary"
          onClick={() => {
          navigate(`/modify?bno=${dto.bno}`);
          }}
          >수정</button>
          <button className="btm btn-secondary" onClick={() => {
            navigate('/')
          }}>리스트</button>
        <button className="btn btn-danger" onClick={handleClickDelete}>삭제</button>
          </div>
              );
          }



export default Read;