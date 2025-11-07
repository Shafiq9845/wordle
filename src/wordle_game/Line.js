import React from 'react'
import './style.css';
const Line = ({ guess, isFinal, word}) => {
  const tiles = [];
  for (let i = 0; i < 5; i++) {
    const char = guess[i];
    let className = "tile";
    if(isFinal){
        if(char ===word[i]){
            className +=" correct";
        }else if(word.includes(char)){
            className +=" present";
        }else{
            className +=" absent";
        }
    }

    tiles.push(<div className={className} key={i}>{char}</div>);
  }
  return (
    <div className='line'>{tiles}</div>
  )
}

export default Line