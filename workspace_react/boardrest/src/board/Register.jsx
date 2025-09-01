import React,{useState} from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios";

function Register(props){
const [form,setForm] = useState({
  title:'',content:'',writerEmail:''
});

const navigate = useNavigate();

const handleChange = (event) => {
  const {name, value} =event.target;
  setForm((prevForm) => ({
    ...prevForm,[name]: value
  }));
}

const handleSubmit = (event) => {
  event.preventDefault();//리액트에서는
// 데이터가있는지 검사

  if (!form.title || !form.content || !form.writerEmail){
    alert("모든항목을 입력해 주세요")
    return;
  }
  axios.post('/boardrest/register', form)
      .then((res) => {
        console.log("받은데이터: ", res.data);
      })
      .catch((error) => {
        console.log('error', error);
      })

  navigate('/'); // 글등록후 리스트로 이동
};


  return(
      <div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="content">title</label>
            <textarea className="form-control"
                      onChange={handleChange} value={form.title}
                      id="title" name="title" placeholder="Title"></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="content">content</label>
            <textarea className="form-control" id="content"
                      onChange={handleChange} value={form.content}
                      name="content" placeholder="Content"></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="writerEmail">writeEmail</label>
            <textarea className="form-control" id="writerEmail"
                      onChange={handleChange} value={form.writerEmail}
                      name="writerEmail" placeholder="writerEmail"></textarea>
          </div>

          <button type="submit" className="btn btn-primary">Submit</button>

        </form>

      </div>
  );
}


export default Register;