import './App.css'
import Header from './components/Header'
// import Main from './components/Main'
// import Footer from './components/Footer'
import Button from './components/Button'

// App 컴포넌트(Component) : 부모 컴포넌트 = 루트 컴포넌트
function App() { 
  const buttonProps = {
    text : '메일',
    color : 'red',
    a : 1,
    b : 2,
    c : 3,
  }
  return (
    <>
      {/* <Header />
      <Main />
      <Footer /> */}
      {/* <h1>Hello React</h1> */}

      {/* 스프레드 연산자 */}
      <Button {...buttonProps}/> 

      <Button text={'카페'}/>
      <Button text={'블로그'}>
        <div>자식 요소</div>
        <Header />
      </Button>
    </>
  )
}

export default App
/*
  컴포넌트(Component)
  - HTML 태그들을 반환하는 함수를 '컴포넌트(Component)'라고 한다
  - 컴포넌트(Component)는 함수의 이름을 따서 이름을 부른다
  - 함수 이름에 첫 글자는 대문자로 작성 그렇지 않고 소문자로만 적으면 내부적으로 함수를 컴포넌트라고 인정하지 않는다  
*/
