import React, { useEffect, useState } from 'react'

const Learn = () => {

    const [isFalse, setIsFalse] = useState(false)

    useEffect(() => {
        console.log("amin:load in first ");
    }, [])


    useEffect(() => {
        if (isFalse) {
            console.log("amin:check boolean ");
        }
    }, [isFalse])





    return (
        <div>
            <p>Learn</p>
            <button
                onClick={() => setIsFalse(!isFalse)}
            >
                boolean
            </button>
        </div>
    )
}

export default Learn;