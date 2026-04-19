export const Practices = () => {
    const students = [1]
    
    console.log(Boolean(students.length))
    console.log(students.length)
    return (
        <>
            <h1>Interview</h1>

            {/* <h2>{students.length && "No Students Found"}</h2> */}
            {/* <h2>{students.length === 0 && "No Students Found"}</h2> */}
            {/* <h2>{!students.length && "No Students Found"}</h2> */}
            <h2>{!Boolean(students.length) && "No Students Found"}</h2>
            <p>{"No Of Students : " + students.length}</p>
        </>
    )
}