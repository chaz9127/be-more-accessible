import Nav from "../components/Nav"

const Layout = ({children}: { children: React.ReactNode}) => {
    return (
        <div className="w-10/12 mx-auto px-2 border font-bold">
            <Nav />
            {children}
        </div>
    )
}

export default Layout