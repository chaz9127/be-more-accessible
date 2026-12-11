const Tag = ({children}: {children: string}) => {
    return (
        <div className="inline-block rounded-3xl border border-white py-2 px-4 min-w-12 text-center">
            {children}
        </div>
    )
}

export default Tag