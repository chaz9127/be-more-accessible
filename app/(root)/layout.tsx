import Nav from "../components/Nav"
import AccessibilityToolbar from "../components/AccessibilityToolbar"

const Layout = ({children}: { children: React.ReactNode}) => {
    return (
        <div>
            <AccessibilityToolbar />
            <div className="w-10/12 max-w-300 mx-auto px-2 tablet:px-8 font-bold">
                <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:outline-2 focus:outline-accent">Skip to Main Content</a>
                <Nav />
                <main id="main">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default Layout