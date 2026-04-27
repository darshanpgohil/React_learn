import "../components/EV.css"

export const EventPropagation = () => {
    const handleGrandParentClick = () => {
        console.log("Grand Parent Clicked")
    }
    const handleParentClick = () => {
        console.log("Parent Clicked")
    }
    const handleClick = (e) => {
        console.log("Button Clicked")   
        e.stopPropagation()   
    }
    return(
        <>
            <section className="main-div" onClickCapture={() => console.log("MainDiv Clicked")}>
                <div className="g-div" onClickCapture={handleGrandParentClick}>
                    <div className="p-div" onClickCapture={handleParentClick}>
                        <button className="c-div" onClickCapture={handleClick}>Click Me</button>
                    </div>
                </div>
            </section>
        </>
    )
}