import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Card1 = () => {
    // let [members,setMembers]=useState(5)
    // let [revenue,setRevenue]=useState(10000)
    // let [ptRequest,setPTrequest]=useState(2)

    let [stats, setStats] = useState({
        membersAvailable: 0,
        revenue: 0,
        ptRequest: 0
    })

    let loadData = async () => {
        let members = await axios.get('http://localhost:3000/members')
        console.log(members)

        let payment = await axios.get('http://localhost:3000/payments')

        let totalIncome = payment.data.filter((p) => p.type === "Payment").reduce((sum, ele) => sum + Number(ele.amount), 0)
        console.log(totalIncome)

        let pendingRequest = await axios.get('http://localhost:3000/ptRequest')
        let pendingReq = pendingRequest.data.filter((p) => p.status === "PENDING").length
        console.log(pendingReq)

        setStats({
            membersAvailable: members.data.length,
            revenue: totalIncome,
            ptRequest: pendingReq
        })
    }
    useEffect(() => {
        loadData()
    }, [])

    return (
        <div className="card1-container">
            <aside className="cards">
                <h2 className='card-number'>{stats.membersAvailable}</h2>
                <p className='card-text'>Members</p>
            </aside>
            <aside className="cards">
                <h2 className='card-number'>₹{stats.revenue}</h2>
                <p className='card-text'>Net Revenue</p>
            </aside>
            <aside className="cards">
                <h2 className='card-number'>{stats.ptRequest}</h2>
                <p className='card-text'>PT Requests</p>
            </aside>
        </div>
    )
}

export default Card1