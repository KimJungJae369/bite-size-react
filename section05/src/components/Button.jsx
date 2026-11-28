export default function Button({children, text, color = "blue"}) {
        // console.log(props);

        // 이벤트 객체
        const onClickButton = (e) => {
          console.log(e);
          console.log(text);
        }
  return (
    <button 
      // 이벤트 핸들러 
      // onClick={() => {
      //   console.log(text);
      // }}


      onClick={onClickButton}
      // onMouseEnter={onClickButton}
      style={{color : color}}>
        {text} - {color}
        {children}
    </button>
  )
}
/*
    props
    - 부모 컴포넌트에서 자식 컴포넌트로 데이터를 전달할 때 사용하는 객체
    - 부모 컴포넌트에 있는 객체를 모두 묶어서 하나의 객체로 자식 컴포넌트에게 전달한다
    - 'props 값이 없을 때 자동으로 설정된 기본 값을 설정해서 오류를 해결할 수 있다

    <구조분해 할당이란?>
    - 배열이나 객체 내부에 있는 값들을 꺼내서 변수에 담는 문법

    <스프레드 연산자란?>
    - 배열이나 객체 내부에 있는 값들을 모두 꺼내서 펼쳐주는 연산자

    <children란?>
    - 부모 컴포넌트에서 자식 요소를 모두 가져와서 children으로 묶어서 자식 컴포넌트로 전달

    


    Event Handing(이벤트 핸들링)
      Event : 웹 내부에서 발생하는 사용자의 행동(버튼 클릭, 메시지 입력, 스크롤 등)
      Handing : 다루다, 처리하다 
    - 이벤트가 발생했을 때 그것을 처리하는 것(버튼 클릭식 경고창 노출, 메시지 입력시 입력값을 콘솔에 출력 등)  
    - 사용자와의 상호작용을 처리하는 방식

    <SyntheticBaseEvent(합성이벤트)>
    - 모든 웹 브라라우저의 이벤트 객체를 하나로 통일한 형태
    - 많은 브라우저가 있지만 웹 브라우저 마다 동작들이 조금씩 달라 각 브라우저 마다 동작이 안되거나 화면이 나오지 않는 현상을 '크로스 브라우징 잇슈(Cros Browsing Issue)'라고 한다
    - '크로스 브라우징 잇슈(Cros Browsing Issue)' 현상을 해결하여 모든 브라우저에서 이벤트 객체를 하나로 통일한 형태를 'SyntheticBaseEvent(합성이벤트)'라고 한다
    - 여러 브라우저들의 규격을 참고해서 하나의 통일된 규격으로 이벤트 객체를 통합을 시킨다
    - 그래서 리액트는 이런 'SyntheticBaseEvent(합성이벤트)'를 사용하여 이벤트 객체를 통일시켜서 모든 브라우저에서 동일하게 동작하도록 한다
*/