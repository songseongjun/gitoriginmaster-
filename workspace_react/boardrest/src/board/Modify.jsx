import React, {useState,useEffect, useRef} from "react";
import axios from "axios";
import {useLocation,useNavigate} from "react-router-dom";

function Modify(props) {
    const [dto, setDto] = useState({bno:'',title:'',content:'',writer:'',regDate:'',modDate:''});
    const navigate = useNavigate();
    const location = useLocation();

    let initDto = useRef(null);

    const handleChange = (event) => {
        const {name, value} = event.target;
        setDto((prevForm) => ({
            ...prevForm, [name]: value
        }));
    }

    //데이터가 있는지검사
    const handleClick = (event) => {
        if(!dto?.title || !dto?.content) {
        alert("모든항목을 입력해 주세요")
        return;
    }
    axios.post(`/boardrest/modify`, dto)
        .then((res) => {
            console.log("받은데이터: ", res.data);
        // navigate(`/read?bno=${dto.bno}`); // 글등록후 리스트로 이동
            navigate('/')
        })
        .catch((error) => {
            console.log('error', error);
        });

};

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        console.log(location);
        console.log(queryParams.toString());
        const  bno = queryParams.get('bno'); //쿼리스트링에서 bno값저장

        axios.get(`/boardrest/read?${queryParams.toString()}`)
            .then((res) => {
                console.log("data",res.data);
                setDto(res.data);
                if (initDto.current == null){
                    initDto.current = JSON.parse(JSON.stringify(res.data));
                }

            })
            .catch((error) => {
                console.log("error:", error);
            });
    }, []);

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

    return(
        <div>
            {dto && (
                <div>
                    <h1 className="my-3">Guestbook Modify Page</h1>
                    <div className="form-group">
                        <label htmlFor="bno">bno</label>
                        <input type="text" className="form-control" id="bno" name="bno" placeholder="bno" value={dto.bno}
                               readOnly/>
                    </div>

                    <div className="form-group">
                        <label htmlFor="title">title</label>
                        <input type="text" className="form-control" id="title" name="title" placeholder="Title"
                               onChange={handleChange}
                               value={dto?.title || ''}
                               />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">content</label>
                        <textarea className="form-control" id="content" name="content" placeholder="Content"
                                  onChange={handleChange}
                                  value={dto?.content || ''}></textarea>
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
                               value={formatDate(dto.regDate)}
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
                    onClick={handleClick}
            >수정</button>

            <button type="button" className="btn btn-secondary"
            onClick={() => {
                setDto(initDto.current);
            }}
            >
                다시쓰기
            </button>
        </div>
    );
}


export default Modify;