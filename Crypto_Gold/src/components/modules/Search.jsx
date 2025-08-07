import React, { useEffect, useState } from 'react'
import styles from './Search.module.css'
import { searchCoin } from '../../services/cryptoApi'
import { RotatingLines } from 'react-loader-spinner'

function Search({currency,setCurrency}) {

  const [text,setText] = useState('')
  const [coins,setCoins] = useState([])
  const [isLoading,setIsLoading] = useState(false)

  useEffect(()=>{
    const controller = new AbortController()
    setCoins([])
    if(!text){
      setIsLoading(false)
      return
    }
    const getData = async ()=> {
    try {
        const res = await fetch(searchCoin(text),{signal:controller.signal})
        const json = await res.json()
        console.log(json)
        if(json.coins){
          setIsLoading(false)
          setCoins(json.coins)
        }else{
          alert(json.status.error_message)
        }
        
      } catch (error) {
        if(error.name !== 'AbortError'){
          alert(error.message)
        }
      }
    };
    setIsLoading(true)
    getData()
   

      return () => {
        controller.abort()
      }
    
  },[text])
  return (
    <div className={styles.search}>
      
      <input type="text" placeholder='🔍Search' value={text} onChange={(e) => setText(e.target.value)}/>

      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value='usd'>USD</option>
        <option value='eur'>EUR</option>
        <option value='jpy'>JPY</option>
      </select>
      <div className={text.length > 0 ? styles.search_result : styles.hide}>
        {isLoading && <RotatingLines
         height="50"
         width="50"
         strokeColor="#3874ff"
         strokeWidth="2"/>}
        <ul>
          {coins.map(coin => <li key={coin.id}>
            <img src={coin.thumb} alt={coin.name} />
         <p>{coin.name}</p>   
            </li>)}
        </ul>
      </div>
    </div>
  )
}

export default Search
