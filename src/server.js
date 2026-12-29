import http from 'node:http';


const server = http.createServer((req, res) => {
   
    if(req.url === "/" && req.method === "GET"){

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            status: 200,
            result: "Welcome to Task-Flow"
        }));

    }

    else if(req.url === "/health" && req.method === "GET"){
        res.writeHead(200, {
            "Content-Type" : "application/json"
        });

        res.end(JSON.stringify({
            status: 200,
            result: "Health section"
        }));
    }

    else{
        res.writeHead(404, {
            "Content-Type" : "application/json"
        });

        res.end(JSON.stringify({
            status: 404,
            message: "Route doesn't exist"}));

    }
  
})


server.listen(3000, ()=>{console.log("serve runing on http://localhost:3000")});