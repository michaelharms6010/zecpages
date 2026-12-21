import React, {useState, useEffect} from "react"
import axios from "axios"
import Countdown from 'react-countdown';
import logo from "../icons/shieldicon.gif"

export default function HalvingCountdown() {
    const [blockHeight, setBlockHeight] = useState(null)
    const [secondsToHalving, setSecondsToHalving] = useState(null)
    const [halvingBlock, setHalvingBlock] = useState(null)

    // Random component
    const Completionist = () => <span>The halving is now!!</span>;

    // Renderer callback with condition
    const renderer = ({ days, hours, minutes, seconds, completed }) => {

        // Render a countdown
        return  (
                    !completed
                    ?    <div className="countdown-container">
                            <CountdownContainer title="Days" value={days}/>
                            <CountdownContainer title="Hours" value={hours}/>
                            <CountdownContainer title="Minutes" value={minutes}/>
                            <CountdownContainer title="Seconds" value={seconds}/>
                        </div>
                    : <div className="countdown-container-complete">Zcash has halved! 🎉</div>
                    
                )

    
    };

    function CountdownContainer({title, value}) {
        return (
            <div className="countdown-container-number">
                <h3>{title}</h3>
                <h2 className="countdown-number">{value}</h2>
            </div>
        )
    }


    // ZecBlock API (CORS enabled, no key): next halving height, current
    // height and estimated seconds until the halving at the current block spacing
    useEffect(_ => {
        axios.get("https://api.zecblock.com/v1/network/halving")
        .then(({data}) => {
            const halving = data.data
            setBlockHeight(+halving.currentHeight)
            setHalvingBlock(+halving.halvingBlock)
            setSecondsToHalving(+halving.estimatedSeconds)
        })
        .catch(e => console.log(e))
    },[])

    return(
        <div className="halving-countdown">
            <img height={200} width={173} src={logo}></img>
            <div className="countdown-header">
                {!!secondsToHalving && <h2>Zcash's next halving will take place at  <br/>~{new Date(Date.now() + secondsToHalving * 1000).toLocaleString()}</h2>}
                {!!halvingBlock && <h2>Halving block: {halvingBlock}</h2>}
                {!!blockHeight && !!halvingBlock && <h2>Current block: {blockHeight} ({halvingBlock - blockHeight} blocks to go)</h2>}
            </div>
            {!!secondsToHalving && 
                <Countdown
                date={Date.now() + secondsToHalving * 1000}
                renderer={renderer}
                />
            }
        </div>
        
    )
}