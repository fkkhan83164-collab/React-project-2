import React from 'react'
import Section1 from './Components/Section-01/Section1'
import Section2 from './Components/Section 02/Section-02'

export const App = () => {
    const user = [
        {
            img: "https://plus.unsplash.com/premium_photo-1661769232651-31c5f92e5b09?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro: "",
            tag: "Satisfied"
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1661753133030-85acedbca77c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro: "",
            tag: "UnderServed"
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1661729994502-7f89d1f06459?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro: "",
            tag: "UnderBanked"
        },
        {
            img: "https://images.unsplash.com/photo-1618673827854-0065d21af001?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro: "",
            tag: "UnderReacted"
        },
        {
           img: "https://images.unsplash.com/photo-1684064680772-c1b9dde43022?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" ,
           intro: "",
           tag: "Under"
        }
    ]

    return (
        <div>
            <Section1 user={user}/>
            <Section2 />
        </div>
    )
}
export default App