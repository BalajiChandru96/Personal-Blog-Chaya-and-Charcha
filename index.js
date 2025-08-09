import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const blgTitle = [];
const blgContent = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res)=>{
    res.render("index.ejs",{
        addStory: false,
        title: blgTitle,
        content: blgContent
    });
});

app.post("/addBlogButton", (req, res)=>{
    res.render("index.ejs",{
        addStory: true,
        title: blgTitle,
        content: blgContent
    })
});

app.post("/publish", (req, res)=>{

    blgTitle.push(req.body["blogTitle"]);
    blgContent.push(req.body["blogContent"]);
    res.redirect("/");
});


app.post("/delete/:id", (req, res)=>{ //here the id is the value or place holding parameter 
    let index = parseInt(req.params.id);

    blgTitle.splice(index, 1);
    blgContent.splice(index, 1);
    res.redirect("/");
});

app.post("/edit/:id", (req, res)=>{ //here the id is the value or place holding parameter 
    let index = parseInt(req.params.id);
    
    res.render("index.ejs",{
        addStory: false,
        title: blgTitle,
        content: blgContent,
        editIndex: index,
        editEnable: true
    });
});

app.post("/save/:id", (req, res)=>{ //here the id is the value or place holding parameter 
    let index = parseInt(req.params.id);
    blgTitle[index] = req.body["blogTitle"];
    blgContent[index] = req.body["blogContent"];
    res.redirect("/")

});

app.post("/cancel", (req, res)=>{ //here the id is the value or place holding parameter 
    res.redirect("/");
});

app.listen(port,()=>{
    console.log(`The server is running in port ${port}.`);
});

