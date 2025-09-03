
import kakao from './assets/kakao.svg'
import naver from './assets/naver.svg'
import google from './assets/google.svg'
import './App.css'

function App() {
  return (
    <>
      <div className="wrap">
        <div className="inner">
          <form action="#">
            <fieldset>
              <legend>로그인 화면</legend>
              <h1><img src="/logo.png" alt="부산it교육센터" /></h1>
              <input type="text" placeholder='아이디 입력' />
              <input type="passward" placeholder='비밀번호 입력' />
              <button>로그인</button>
              <div className="find_join">
                <a href="#">비밀번호 찾기</a>
                <a href="#">회원가입</a>
              </div>
            </fieldset>
          </form>
          <div className="sns_login">
            <p>SNS 계정으로 로그인</p>
            <ul>
              <li><a href="#"><img src={kakao} alt="카카오" /></a></li>
              <li><a href="#"><img src={naver} alt="네이버" /></a></li>
              <li><a href="#"><img src={google} alt="구글" /></a></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
