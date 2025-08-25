import React from 'react'
import Student from './Student';

export default function listStudent() {
const students = [
    { id: 1, name: "Nguyễn Văn Nam", age: 20, major: "Computer Science" },
    { id: 2, name: "Trần Thị Hoa", age: 22, major: "Mathematics" },
    { id: 3, name: "Lê Văn Minh", age: 21, major: "Physics" },
    { id: 4, name: "Phạm Thị Lan", age: 23, major: "Chemistry" },
    { id: 5, name: "Hoàng Văn Hùng", age: 19, major: "Biology" },
    { id: 6, name: "Đỗ Thị Hạnh", age: 24, major: "Engineering" },
    { id: 7, name: "Vũ Văn An", age: 20, major: "Economics" },
    { id: 8, name: "Phan Thị Mai", age: 22, major: "Medicine" },
  ];

//mảng lưu trữ Item jsx trong student
let content = [];
for (let i=0; i<students.length; i++){
  content.push(
    <Student 
      key={students[i].id}
      item={students[i]}
    />
  )
}
//render 
  return(
    <>
    <h1 className='listTitle'>Student List</h1>
    <div className="student__content">{content}</div>
    </>
  ) 

}
