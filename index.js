import express from "express"
const app = express ();



let notes = [];
app.use(express.json());

app.get ("/" , (req,res) => {
    res.send("hello world");

})


app.post("/notes", (req,res) => {
let {title , content} = req.body;
notes.push(req.body);
console.log(notes);
res.json({
    message: "notes created successfully"
})

})

app.get("/notes", (req,res) => {
    res.json(notes);
})
  
app.delete("/notes/:indexid",(req,res)=>{
    const indexid = req.params.indexid
    delete notes[indexid]
    res.json({
        message: "deleted successfully"
    })
  
    })

  app.patch("/notes/:indexid", (req,res)=>{
        const indexid = req.params.indexid
        console.log(indexid)
        
        const {title,content} = req.body
        notes[indexid ].title = title
        notes[indexid].content = content
        res.json({
            message: "updated successfully"
        })
    
  })


app.listen(3000, () => {
    console.log("server started successfully")
})