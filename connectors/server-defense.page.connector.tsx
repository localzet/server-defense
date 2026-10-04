import {useNavigate} from 'react-router-dom'
import {useEffect} from 'react'

import {ServerDefensePage} from '../components/server-defense.page'
import {useServerDefenseStore} from "../components/server-defense.store";
import {ROUTES} from "@shared/constants";

export const ServerDefensePageConnector = () => {
    const navigate = useNavigate()
    const {isServerDefenseUnlocked} = useServerDefenseStore()

    useEffect(() => {
        if (!isServerDefenseUnlocked) {
            navigate(ROUTES.DASHBOARD.HOME, {replace: true})
        }
    }, [isServerDefenseUnlocked, navigate])

    if (!isServerDefenseUnlocked) {
        return null
    }

    return <ServerDefensePage/>
}
