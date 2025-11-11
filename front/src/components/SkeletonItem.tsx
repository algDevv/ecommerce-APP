const SkeletonItem = () => {
    return (
        <div className="flex w-[80%] p-6 h-44 lg:h-58 flex-row gap-4">
            <div className="skeleton h-30 w-1/2 bg-gray-300"></div>
            <div className="flex flex-col w-1/2 gap-4">
                <div className="skeleton h-4 w-28 bg-gray-300"></div>
                <div className="skeleton h-4 w-full bg-gray-300"></div>
                <div className="skeleton h-4 w-full bg-gray-300"></div>
            </div>
        </div>

    )
}

export default SkeletonItem