const SkeletonCart = () => {
    return (
        <div className="flex w-full p-6 h-full flex-col gap-8">
            <div className="skeleton h-1/10 w-full bg-gray-300"></div>
            <div className="flex flex-col w-full gap-10">
                <div className="skeleton h-4 w-full bg-gray-300"></div>
                <div className="skeleton h-2 w-1/2 bg-gray-300"></div>
                <div className="skeleton h-4 w-full bg-gray-300"></div>
                <div className="skeleton h-2 w-1/2 bg-gray-300"></div>
                <div className="skeleton h-4 w-full bg-gray-300"></div>
                <div className="skeleton h-2 w-1/2 bg-gray-300"></div>
                <div className="skeleton h-4 w-full bg-gray-300"></div>
                <div className="skeleton h-2 w-1/2 bg-gray-300"></div>
                <div className="skeleton h-4 w-full bg-gray-300"></div>
                <div className="skeleton h-2 w-1/2 bg-gray-300"></div>
            </div>
        </div>
    )
}

export default SkeletonCart