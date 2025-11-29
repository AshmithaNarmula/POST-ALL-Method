fetch("http://localhost:4000/Student_data").then(res => res.json())
.then(Student_data => {
    for(let i=0;i<Student_data.length;i++){
        fetch(`http://localhost:4000/Student_data/${Student_data[i].id}`,
            {  
            "method" : "DELETE"
        })
    }
}).then(res =>{
    if(res.ok){
        console.log(res.status,res.statusText);  
    }else{
        console.log("something went wrong");
        
    }
}
).catch(Student_data=>(Student_data))




