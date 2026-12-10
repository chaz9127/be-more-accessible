'use client'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import Button from "./Button"

const subscribe = () => () => {}

const AccessibilityToolbar = () => {
    const { resolvedTheme, setTheme } = useTheme()
    // false during SSR and hydration, true afterwards (server can't know the theme)
    const mounted = useSyncExternalStore(subscribe, () => true, () => false)
    const isDark = mounted && resolvedTheme === 'dark'
    return (
        <div className="min-h-15 bg-surface font-bold flex justify-end items-center">
            <div className="flex justify-end w-10/12 mx-auto px-2 tablet:px-8">
                <Button aria-pressed={isDark} text={`${isDark ? 'Dark' : 'Light'} theme`} icon={"checkmark"} onClick={() => setTheme(isDark ? 'light' : 'dark')}/>
            </div>
        </div>
    )
}

export default AccessibilityToolbar