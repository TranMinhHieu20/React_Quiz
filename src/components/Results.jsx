import React from 'react'

const Results = (props) => {
  return (
    <div>
      <h2>Kết quả</h2>
      <p className="result">
        Chúc mừng bạn đã đúng {props.score}/{props.totalQuestion} câu hỏi!
      </p>
      <div className="resultButtonsContainer">
        <button className="result-button" onClick={props.back}>
          Back
        </button>
        <button className="result-button" onClick={props.reStart}>
          Restart
        </button>
      </div>
    </div>
  )
}

export default Results
