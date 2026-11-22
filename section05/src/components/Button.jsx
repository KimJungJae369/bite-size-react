export default function Button({children, text, color = "blue"}) {
        // console.log(props);
  return (
    <button style={{color : color}}>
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
*/