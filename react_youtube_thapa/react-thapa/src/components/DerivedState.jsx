import { useState } from "react"

export const DerivedState = () => {
    const [students, setStudents] = useState([
        {
            name: "Tommy Shalby",
            age: 25,
        },
        {
            name: "Arthar Shalby",
            age: 30,
        },
        {
            name: "Adda Shalby",
            age: 35
        },
    ])

    console.log(students)

    const studensCount = students.length
    const studentsAgeAverage = students.reduce((accum, curElem) => accum + curElem.age,0) / studensCount

    return(
        <>
            <h1>Students Details</h1>

            <ul>
                {
                    students.map(({ name, age }, index) => (
                        <li key={index}>
                            {name} - {age} years old
                        </li>
                    ))
                }
            </ul>

            <p>Total Students - {studensCount}</p>
            <p>Total Students Age Average - {studentsAgeAverage}</p>
        </>
    )
}