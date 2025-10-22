import '../css/Sport.css'
import { useState } from "react"
import { getSportEvents, type SportsResponse } from '../api'
import UserInput from "../components/UserInput"
import type React from 'react'

function Sport() {

    const [searchQuery, setSearchQuery] = useState("")
    const [sportEvents, setSportEvents] = useState<SportsResponse | null>(null)
    const [error, setError] = useState<string | null>(null)
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value)
    }

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") 
        fetchSportEvents()
    }

    const fetchSportEvents = () => {
        if (!searchQuery.trim()) return

        getSportEvents(searchQuery)
        .then((res) => {
            setSportEvents(res)
            setError(null)
        })
        .catch((err) => setError(err.message))
    }

    return (
        <div className="container">
            <h1 className="container-header">Sport Events</h1>
            <UserInput
                type="text"
                className="sports-search"
                placeholder="Search.."
                value={searchQuery}
                onChange={handleInputChange}
                onKeyDown={handleSearch}
            />
            {error && <p>{error}</p>}
            {sportEvents && (
                <div className="sports-container">
                    <h2 className="container-subheader">Football matches</h2>
                    {sportEvents.football.map((match,i) => (
                        <div key={i} className="sports-card">{match.match} at {match.stadium}</div>
                    ))}
                </div>
            )}
        </div>

    )
}

export default Sport